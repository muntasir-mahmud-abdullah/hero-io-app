import { useState } from 'react';
import { toast } from 'react-toastify';

function loadInstalledApps(): number[] {
  const stored = localStorage.getItem('installedApps');
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.every(item => typeof item === 'number')) {
      return parsed;
    }
    localStorage.removeItem('installedApps');
    return [];
  } catch {
    localStorage.removeItem('installedApps');
    return [];
  }
}

export const useInstallApp = () => {
  const [installedApps, setInstalledApps] = useState<number[]>(loadInstalledApps);

  const installApp = (appId: number) => {
    if (installedApps.includes(appId)) {
      toast.info('App is already installed');
      return;
    }
    const newInstalled = [...installedApps, appId];
    setInstalledApps(newInstalled);
    localStorage.setItem('installedApps', JSON.stringify(newInstalled));
    toast.success('App installed successfully!');
  };

  const uninstallApp = (appId: number) => {
    const newInstalled = installedApps.filter(id => id !== appId);
    setInstalledApps(newInstalled);
    localStorage.setItem('installedApps', JSON.stringify(newInstalled));
    toast.success('App uninstalled successfully!');
  };

  const isInstalled = (appId: number) => installedApps.includes(appId);

  return { installedApps, installApp, uninstallApp, isInstalled };
};
