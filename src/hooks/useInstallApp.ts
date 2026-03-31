import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export const useInstallApp = () => {
  const [installedApps, setInstalledApps] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('installedApps');
    if (stored) {
      try {
        setInstalledApps(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse installed apps from local storage');
      }
    }
  }, []);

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
