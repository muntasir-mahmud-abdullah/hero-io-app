import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useInstallApp } from '../useInstallApp';

vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
    info: vi.fn(),
  },
}));

describe('useInstallApp', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('starts with an empty installed apps list', () => {
    const { result } = renderHook(() => useInstallApp());
    expect(result.current.installedApps).toEqual([]);
  });

  it('loads installed apps from localStorage on mount', () => {
    localStorage.setItem('installedApps', JSON.stringify([1, 2, 3]));
    const { result } = renderHook(() => useInstallApp());
    expect(result.current.installedApps).toEqual([1, 2, 3]);
  });

  it('handles corrupted localStorage data gracefully', () => {
    localStorage.setItem('installedApps', 'not-valid-json');
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { result } = renderHook(() => useInstallApp());
    expect(result.current.installedApps).toEqual([]);
    consoleSpy.mockRestore();
  });

  it('installs an app and persists to localStorage', async () => {
    const { toast } = await import('react-toastify');
    const { result } = renderHook(() => useInstallApp());

    act(() => {
      result.current.installApp(5);
    });

    expect(result.current.installedApps).toEqual([5]);
    expect(JSON.parse(localStorage.getItem('installedApps')!)).toEqual([5]);
    expect(toast.success).toHaveBeenCalledWith('App installed successfully!');
  });

  it('does not install a duplicate app', async () => {
    const { toast } = await import('react-toastify');
    localStorage.setItem('installedApps', JSON.stringify([5]));
    const { result } = renderHook(() => useInstallApp());

    act(() => {
      result.current.installApp(5);
    });

    expect(result.current.installedApps).toEqual([5]);
    expect(toast.info).toHaveBeenCalledWith('App is already installed');
  });

  it('uninstalls an app and persists to localStorage', async () => {
    const { toast } = await import('react-toastify');
    localStorage.setItem('installedApps', JSON.stringify([1, 2, 3]));
    const { result } = renderHook(() => useInstallApp());

    act(() => {
      result.current.uninstallApp(2);
    });

    expect(result.current.installedApps).toEqual([1, 3]);
    expect(JSON.parse(localStorage.getItem('installedApps')!)).toEqual([1, 3]);
    expect(toast.success).toHaveBeenCalledWith('App uninstalled successfully!');
  });

  it('isInstalled returns true for installed app', () => {
    localStorage.setItem('installedApps', JSON.stringify([7]));
    const { result } = renderHook(() => useInstallApp());
    expect(result.current.isInstalled(7)).toBe(true);
  });

  it('isInstalled returns false for non-installed app', () => {
    const { result } = renderHook(() => useInstallApp());
    expect(result.current.isInstalled(99)).toBe(false);
  });

  it('can install multiple apps sequentially', () => {
    const { result } = renderHook(() => useInstallApp());

    act(() => {
      result.current.installApp(1);
    });
    act(() => {
      result.current.installApp(2);
    });

    expect(result.current.installedApps).toEqual([1, 2]);
    expect(result.current.isInstalled(1)).toBe(true);
    expect(result.current.isInstalled(2)).toBe(true);
  });
});
