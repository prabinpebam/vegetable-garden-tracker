import { create } from 'zustand';
import { AppNotification } from '@shared/types';
import { ipcInvoke } from '../utils/ipc';

interface Toast {
  id: string;
  message: string;
  variant: 'success' | 'warning' | 'error' | 'info';
  duration: number;
}

interface NotificationStore {
  notifications: AppNotification[];
  unreadCount: number;
  toasts: Toast[];

  loadNotifications: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
  dismiss: (id: string) => Promise<void>;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

let toastCounter = 0;

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  toasts: [],

  loadNotifications: async () => {
    const notifications = await ipcInvoke<AppNotification[]>('db:notifications:getUnread');
    set({ notifications, unreadCount: notifications.length });
  },

  markRead: async (id) => {
    await ipcInvoke<void>('db:notifications:markRead', id);
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, is_read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));
  },

  dismiss: async (id) => {
    await ipcInvoke<void>('db:notifications:dismiss', id);
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));
  },

  addToast: (toast) => {
    const id = `toast-${++toastCounter}`;
    const newToast = { ...toast, id };
    set((state) => ({
      toasts: [...state.toasts.slice(-2), newToast], // max 3 toasts
    }));
    // Auto-remove
    setTimeout(() => {
      get().removeToast(id);
    }, toast.duration || 5000);
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));
