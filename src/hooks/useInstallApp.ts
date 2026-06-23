import { useState } from 'react';
import { toast } from 'react-toastify';

const STORAGE_KEY = 'installedApps';

function readInstalledApps(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.every(item => typeof item === 'number')) {
      return parsed as number[];
    }
    localStorage.removeItem(STORAGE_KEY);
    toast.warn('Installed apps data was corrupted and has been reset.');
    return [];
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage completely inaccessible
    }
    toast.error('Failed to load installed apps from storage.');
    return [];
  }
}

function writeInstalledApps(apps: number[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
    return true;
  } catch {
    toast.error('Failed to save to local storage. Storage may be full or unavailable.');
    return false;
  }
}

export const useInstallApp = () => {
  const [installedApps, setInstalledApps] = useState<number[]>(readInstalledApps);

  const installApp = (appId: number) => {
    if (installedApps.includes(appId)) {
      toast.info('App is already installed');
      return;
    }
    const newInstalled = [...installedApps, appId];
    if (writeInstalledApps(newInstalled)) {
      setInstalledApps(newInstalled);
      toast.success('App installed successfully!');
    }
  };

  const uninstallApp = (appId: number) => {
    const newInstalled = installedApps.filter(id => id !== appId);
    if (writeInstalledApps(newInstalled)) {
      setInstalledApps(newInstalled);
      toast.success('App uninstalled successfully!');
    }
  };

  const isInstalled = (appId: number) => installedApps.includes(appId);

  return { installedApps, installApp, uninstallApp, isInstalled };
};
