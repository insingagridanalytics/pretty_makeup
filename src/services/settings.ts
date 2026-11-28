import { SiteSettings } from '../types';
import { apiRequest, subscribeServerTopic } from './api';

export function subscribeSettings(
  onData: (settings: SiteSettings) => void,
  onError?: (err: Error) => void
): () => void {
  const load = async () => {
    try {
      const s = await apiRequest<SiteSettings>('/api/settings');
      onData(s);
    } catch (err) {
      onError?.(err instanceof Error ? err : new Error('Could not load settings.'));
    }
  };

  void load();
  return subscribeServerTopic(['settings'], () => {
    void load();
  });
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  await apiRequest<SiteSettings>(
    '/api/settings',
    {
      method: 'PUT',
      body: JSON.stringify(settings),
    },
    true
  );
}
