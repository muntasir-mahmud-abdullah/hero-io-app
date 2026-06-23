import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import MyInstallations from '../MyInstallations';

vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
    info: vi.fn(),
  },
}));

const renderMyInstallations = () =>
  render(
    <MemoryRouter>
      <MyInstallations />
    </MemoryRouter>
  );

describe('MyInstallations', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders the page heading', () => {
    renderMyInstallations();
    expect(screen.getByText('My Installations')).toBeInTheDocument();
  });

  it('shows empty state when no apps are installed', () => {
    renderMyInstallations();
    expect(screen.getByText('No apps installed yet')).toBeInTheDocument();
    expect(screen.getByText('Browse Apps')).toBeInTheDocument();
  });

  it('Browse Apps link points to /apps', () => {
    renderMyInstallations();
    const link = screen.getByText('Browse Apps');
    expect(link.closest('a')).toHaveAttribute('href', '/apps');
  });

  it('shows app count badge', () => {
    renderMyInstallations();
    expect(screen.getByText('0 Apps')).toBeInTheDocument();
  });

  it('renders installed apps from localStorage', () => {
    localStorage.setItem('installedApps', JSON.stringify([1, 2]));
    renderMyInstallations();
    expect(screen.getByText('WhatsApp')).toBeInTheDocument();
    expect(screen.getByText('Facebook')).toBeInTheDocument();
    expect(screen.getByText('2 Apps')).toBeInTheDocument();
  });

  it('shows company name for installed apps', () => {
    localStorage.setItem('installedApps', JSON.stringify([1]));
    renderMyInstallations();
    expect(screen.getByText('Meta')).toBeInTheDocument();
  });

  it('shows app size and rating', () => {
    localStorage.setItem('installedApps', JSON.stringify([1]));
    renderMyInstallations();
    expect(screen.getByText('23 MB')).toBeInTheDocument();
    expect(screen.getByText('4.4 ★')).toBeInTheDocument();
  });

  it('uninstalls an app when clicking the uninstall button', async () => {
    const user = userEvent.setup();
    localStorage.setItem('installedApps', JSON.stringify([1]));
    renderMyInstallations();

    expect(screen.getByText('WhatsApp')).toBeInTheDocument();

    const uninstallBtn = screen.getByTitle('Uninstall App');
    await user.click(uninstallBtn);

    expect(screen.queryByText('WhatsApp')).not.toBeInTheDocument();
    expect(screen.getByText('No apps installed yet')).toBeInTheDocument();
  });

  it('renders app images', () => {
    localStorage.setItem('installedApps', JSON.stringify([1]));
    renderMyInstallations();
    const img = screen.getByAltText('WhatsApp');
    expect(img).toBeInTheDocument();
  });

  it('renders links to app detail pages', () => {
    localStorage.setItem('installedApps', JSON.stringify([1]));
    renderMyInstallations();
    const links = screen.getAllByRole('link').filter(link => link.getAttribute('href') === '/apps/1');
    expect(links.length).toBeGreaterThan(0);
  });
});
