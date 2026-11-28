let activeAuthToken: string | null = null;

export function setAuthToken(token: string | null): void {
  activeAuthToken = token;
}

export function getAuthToken(): string | null {
  return activeAuthToken;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  requireAuth = false
): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (requireAuth && activeAuthToken) {
    headers.set('Authorization', `Bearer ${activeAuthToken}`);
  } else if (activeAuthToken && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${activeAuthToken}`);
  }

  const res = await fetch(path, { ...options, headers });
  const text = await res.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
  }

  if (!res.ok) {
    const errMsg =
      (parsed as { error?: string } | null)?.error ||
      `Request failed (${res.status}).`;
    throw new Error(errMsg);
  }

  return parsed as T;
}

type TopicListener = (topic: string) => void;
const listeners = new Set<TopicListener>();
let eventSource: EventSource | null = null;

function ensureEventSource(): void {
  if (typeof window === 'undefined' || eventSource) return;
  eventSource = new EventSource('/api/events');
  eventSource.onmessage = (event) => {
    try {
      const payload = JSON.parse(event.data) as { topic?: string };
      if (payload.topic) {
        listeners.forEach((fn) => fn(payload.topic!));
      }
    } catch {
      // Ignore malformed SSE payload
    }
  };
  eventSource.onerror = () => {
    eventSource?.close();
    eventSource = null;
    if (listeners.size > 0) {
      window.setTimeout(ensureEventSource, 3000);
    }
  };
}

export function subscribeServerTopic(
  topics: string[],
  onUpdate: () => void
): () => void {
  const topicSet = new Set(topics);
  const handler: TopicListener = (topic) => {
    if (topicSet.has(topic)) {
      onUpdate();
    }
  };
  listeners.add(handler);
  ensureEventSource();

  return () => {
    listeners.delete(handler);
    if (listeners.size === 0 && eventSource) {
      eventSource.close();
      eventSource = null;
    }
  };
}
