import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ErrorPage from '../ErrorPage';

const renderErrorPage = () =>
  render(
    <MemoryRouter>
      <ErrorPage />
    </MemoryRouter>
  );

describe('ErrorPage', () => {
  it('renders the 404 status code', () => {
    renderErrorPage();
    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('renders the Page Not Found heading', () => {
    renderErrorPage();
    expect(screen.getByText('Page Not Found')).toBeInTheDocument();
  });

  it('renders descriptive text', () => {
    renderErrorPage();
    expect(screen.getByText(/might have been removed/)).toBeInTheDocument();
  });

  it('renders a Return Home link pointing to /', () => {
    renderErrorPage();
    const link = screen.getByText('Return Home');
    expect(link).toBeInTheDocument();
    expect(link.closest('a')).toHaveAttribute('href', '/');
  });
});
