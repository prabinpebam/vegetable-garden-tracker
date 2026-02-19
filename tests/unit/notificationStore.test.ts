import { describe, it, expect, beforeEach } from 'vitest';
import { useNotificationStore } from '@renderer/stores/notificationStore';

describe('NotificationStore', () => {
  beforeEach(() => {
    useNotificationStore.setState({
      notifications: [],
      unreadCount: 0,
      toasts: [],
    });
  });

  it('initial state has empty notifications', () => {
    const state = useNotificationStore.getState();
    expect(state.notifications).toEqual([]);
    expect(state.unreadCount).toBe(0);
  });

  it('adds a toast', () => {
    useNotificationStore.getState().addToast({
      message: 'Test toast',
      variant: 'success',
      duration: 5000,
    });
    const state = useNotificationStore.getState();
    expect(state.toasts).toHaveLength(1);
    expect(state.toasts[0].message).toBe('Test toast');
    expect(state.toasts[0].variant).toBe('success');
  });

  it('removes a toast', () => {
    useNotificationStore.getState().addToast({
      message: 'Toast 1',
      variant: 'info',
      duration: 5000,
    });
    const toastId = useNotificationStore.getState().toasts[0].id;
    useNotificationStore.getState().removeToast(toastId);
    expect(useNotificationStore.getState().toasts).toHaveLength(0);
  });

  it('limits toasts to 3', () => {
    const store = useNotificationStore.getState();
    store.addToast({ message: 'Toast 1', variant: 'info', duration: 5000 });
    store.addToast({ message: 'Toast 2', variant: 'info', duration: 5000 });
    store.addToast({ message: 'Toast 3', variant: 'info', duration: 5000 });
    store.addToast({ message: 'Toast 4', variant: 'info', duration: 5000 });
    expect(useNotificationStore.getState().toasts.length).toBeLessThanOrEqual(3);
  });
});
