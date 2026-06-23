import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppCard from '../AppCard';

const mockApp = {
  id: 1,
  title: 'Test App',
  image: '/test-image.png',
  downloads: 498248,
  ratingAvg: 4.4,
  companyName: 'Test Company',
};

const renderAppCard = (app = mockApp) =>
  render(
    <MemoryRouter>
      <AppCard app={app} />
    </MemoryRouter>
  );

describe('AppCard', () => {
  it('renders the app title', () => {
    renderAppCard();
    expect(screen.getByText('Test App')).toBeInTheDocument();
  });

  it('renders the company name', () => {
    renderAppCard();
    expect(screen.getByText('Test Company')).toBeInTheDocument();
  });

  it('renders the app image with correct alt text', () => {
    renderAppCard();
    const img = screen.getByAltText('Test App');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', '/test-image.png');
  });

  it('renders the rating with one decimal place', () => {
    renderAppCard();
    expect(screen.getByText('4.4')).toBeInTheDocument();
  });

  it('formats download count in K notation', () => {
    renderAppCard();
    expect(screen.getByText('498.2K')).toBeInTheDocument();
  });

  it('formats downloads in M notation for millions', () => {
    renderAppCard({ ...mockApp, downloads: 1500000 });
    expect(screen.getByText('1.5M')).toBeInTheDocument();
  });

  it('shows raw number for downloads under 1000', () => {
    renderAppCard({ ...mockApp, downloads: 500 });
    expect(screen.getByText('500')).toBeInTheDocument();
  });

  it('links to the correct app detail page', () => {
    renderAppCard();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/apps/1');
  });
});
