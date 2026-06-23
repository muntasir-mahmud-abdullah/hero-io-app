import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';

describe('Footer', () => {
  it('renders the brand name', () => {
    render(<Footer />);
    expect(screen.getByText('Hero IO')).toBeInTheDocument();
  });

  it('renders the description text', () => {
    render(<Footer />);
    expect(screen.getByText(/Discover the best applications/)).toBeInTheDocument();
  });

  it('renders Quick Links section', () => {
    render(<Footer />);
    expect(screen.getByText('Quick Links')).toBeInTheDocument();
  });

  it('renders Legal section', () => {
    render(<Footer />);
    expect(screen.getByText('Legal')).toBeInTheDocument();
  });

  it('renders quick links: Home, All Apps, My Installations, About Us', () => {
    render(<Footer />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('All Apps')).toBeInTheDocument();
    expect(screen.getByText('My Installations')).toBeInTheDocument();
    expect(screen.getByText('About Us')).toBeInTheDocument();
  });

  it('renders legal links: Privacy Policy, Terms of Service, Cookie Policy, Support', () => {
    render(<Footer />);
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
    expect(screen.getByText('Terms of Service')).toBeInTheDocument();
    expect(screen.getByText('Cookie Policy')).toBeInTheDocument();
    expect(screen.getByText('Support')).toBeInTheDocument();
  });

  it('renders the current year in copyright', () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`${year}`))).toBeInTheDocument();
  });

  it('renders 4 social media icon links', () => {
    render(<Footer />);
    const socialLinks = screen.getAllByRole('link').filter(link => link.getAttribute('href') === '#');
    expect(socialLinks.length).toBeGreaterThanOrEqual(4);
  });
});
