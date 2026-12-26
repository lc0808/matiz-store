import { useStore } from '@/hooks/useStore';
import { createStore } from '@/lib/store';

const announcementStore = createStore({ id: 0, text: '' });

export function announce(text: string) {
  announcementStore.set({ id: announcementStore.get().id + 1, text });
}

export function useAnnouncement() {
  return useStore(announcementStore);
}
