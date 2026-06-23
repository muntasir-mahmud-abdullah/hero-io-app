import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from '../Header';

const renderHeader = () =>
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );

describe('Header', () => {
  it('renders the brand name', () => {
    renderHeader();
    expect(screen.getByText('Hero IO')).toBeInTheDocument();
  });

  it('renders the logo image', () => {
    renderHeader();
    const logo = screen.getByAltText('Hero IO Logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', '/logo.png');
  });

  it('renders Home navigation link', () => {
    renderHeader();
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('renders Apps navigation link', () => {
    renderHeader();
    expect(screen.getByText('Apps')).toBeInTheDocument();
  });

  it('renders Installation navigation link', () => {
    renderHeader();
    expect(screen.getByText('Installation')).toBeInTheDocument();
  });

  it('renders the Contribution link that opens in a new tab', () => {
    renderHeader();
    const link = screen.getByText('Contribution').closest('a');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('Home link points to /', () => {
    renderHeader();
    const link = screen.getByText('Home');
    expect(link).toHaveAttribute('href', '/');
  });

  it('Apps link points to /apps', () => {
    renderHeader();
    const link = screen.getByText('Apps');
    expect(link).toHaveAttribute('href', '/apps');
  });

  it('Installation link points to /installation', () => {
    renderHeader();
    const link = screen.getByText('Installation');
    expect(link).toHaveAttribute('href', '/installation');
  });
});
