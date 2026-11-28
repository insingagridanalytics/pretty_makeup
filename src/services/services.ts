import { ServiceCategoryDoc } from '../types';
import { apiRequest, subscribeServerTopic } from './api';

export function subscribeServices(
  onData: (categories: ServiceCategoryDoc[]) => void,
  onError?: (err: Error) => void
): () => void {
  const load = async () => {
    try {
      const cats = await apiRequest<ServiceCategoryDoc[]>('/api/services');
      onData(cats);
    } catch (err) {
      onError?.(err instanceof Error ? err : new Error('Could not load services.'));
    }
  };

  void load();
  return subscribeServerTopic(['services'], () => {
    void load();
  });
}

export async function saveAllServiceCategories(
  categories: ServiceCategoryDoc[]
): Promise<void> {
  await apiRequest<ServiceCategoryDoc[]>(
    '/api/services',
    {
      method: 'PUT',
      body: JSON.stringify({ categories }),
    },
    true
  );
}
