import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AppDetails from '../AppDetails';

vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
    info: vi.fn(),
  },
}));

const renderAppDetails = (appId: string) =>
  render(
    <MemoryRouter initialEntries={[`/apps/${appId}`]}>
      <Routes>
        <Route path="/apps/:id" element={<AppDetails />} />
        <Route path="/error" element={<div>Error Page</div>} />
      </Routes>
    </MemoryRouter>
  );

describe('AppDetails', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders app title for a valid app id', () => {
    renderAppDetails('1');
    expect(screen.getByText('WhatsApp')).toBeInTheDocument();
  });

  it('renders company name', () => {
    renderAppDetails('1');
    expect(screen.getByText('Meta')).toBeInTheDocument();
  });

  it('renders rating with one decimal', () => {
    renderAppDetails('1');
    expect(screen.getAllByText('4.4').length).toBeGreaterThanOrEqual(1);
  });

  it('renders download count formatted', () => {
    renderAppDetails('1');
    expect(screen.getByText('498.2K')).toBeInTheDocument();
  });

  it('renders size in MB', () => {
    renderAppDetails('1');
    expect(screen.getByText('23 MB')).toBeInTheDocument();
  });

  it('renders the app description', () => {
    renderAppDetails('1');
    expect(screen.getByText(/great app for your daily needs/)).toBeInTheDocument();
  });

  it('renders an Install button when app is not installed', () => {
    renderAppDetails('1');
    expect(screen.getByText('Install Application')).toBeInTheDocument();
  });

  it('renders Uninstall and Installed buttons when app is installed', () => {
    localStorage.setItem('installedApps', JSON.stringify([1]));
    renderAppDetails('1');
    expect(screen.getByText('Uninstall')).toBeInTheDocument();
    expect(screen.getByText('Installed')).toBeInTheDocument();
  });

  it('installs app when clicking Install button', async () => {
    const user = userEvent.setup();
    renderAppDetails('1');

    const installBtn = screen.getByText('Install Application');
    await user.click(installBtn);

    expect(screen.getByText('Uninstall')).toBeInTheDocument();
    expect(screen.getByText('Installed')).toBeInTheDocument();
  });

  it('uninstalls app when clicking Uninstall button', async () => {
    const user = userEvent.setup();
    localStorage.setItem('installedApps', JSON.stringify([1]));
    renderAppDetails('1');

    const uninstallBtn = screen.getByText('Uninstall');
    await user.click(uninstallBtn);

    expect(screen.getByText('Install Application')).toBeInTheDocument();
  });

  it('redirects to error page for non-existent app id', () => {
    renderAppDetails('9999');
    expect(screen.getByText('Error Page')).toBeInTheDocument();
  });

  it('renders the Ratings & Reviews section', () => {
    renderAppDetails('1');
    expect(screen.getByText('Ratings & Reviews')).toBeInTheDocument();
  });

  it('renders rating bars for all star levels', () => {
    renderAppDetails('1');
    expect(screen.getByText('1 star')).toBeInTheDocument();
    expect(screen.getByText('2 star')).toBeInTheDocument();
    expect(screen.getByText('3 star')).toBeInTheDocument();
    expect(screen.getByText('4 star')).toBeInTheDocument();
    expect(screen.getByText('5 star')).toBeInTheDocument();
  });

  it('renders the About this App section', () => {
    renderAppDetails('1');
    expect(screen.getByText('About this App')).toBeInTheDocument();
  });
});
