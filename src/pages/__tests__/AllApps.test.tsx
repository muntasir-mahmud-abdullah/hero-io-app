import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import AllApps from '../AllApps';

const renderAllApps = () =>
  render(
    <MemoryRouter>
      <AllApps />
    </MemoryRouter>
  );

describe('AllApps', () => {
  it('renders the page heading', () => {
    renderAllApps();
    expect(screen.getByText('All Applications')).toBeInTheDocument();
  });

  it('renders the search input', () => {
    renderAllApps();
    expect(screen.getByPlaceholderText('Search apps...')).toBeInTheDocument();
  });

  it('renders the sort select with default "Highest Rated"', () => {
    renderAllApps();
    const select = screen.getByDisplayValue('Highest Rated');
    expect(select).toBeInTheDocument();
  });

  it('renders app cards from the data', () => {
    renderAllApps();
    expect(screen.getByText('WhatsApp')).toBeInTheDocument();
    expect(screen.getByText('Facebook')).toBeInTheDocument();
  });

  it('filters apps by search term', async () => {
    const user = userEvent.setup();
    renderAllApps();

    const searchInput = screen.getByPlaceholderText('Search apps...');
    await user.type(searchInput, 'WhatsApp');

    expect(screen.getByText('WhatsApp')).toBeInTheDocument();
    expect(screen.queryByText('Facebook')).not.toBeInTheDocument();
  });

  it('shows "No apps found" when search yields no results', async () => {
    const user = userEvent.setup();
    renderAllApps();

    const searchInput = screen.getByPlaceholderText('Search apps...');
    await user.type(searchInput, 'xyznonexistent');

    expect(screen.getByText('No apps found')).toBeInTheDocument();
  });

  it('search is case-insensitive', async () => {
    const user = userEvent.setup();
    renderAllApps();

    const searchInput = screen.getByPlaceholderText('Search apps...');
    await user.type(searchInput, 'whatsapp');

    expect(screen.getByText('WhatsApp')).toBeInTheDocument();
  });

  it('sorts by name A-Z', async () => {
    const user = userEvent.setup();
    renderAllApps();

    const select = screen.getByDisplayValue('Highest Rated');
    await user.selectOptions(select, 'title-asc');

    const links = screen.getAllByRole('link');
    const appTitles = links
      .map(link => link.querySelector('h3')?.textContent)
      .filter(Boolean);

    const sorted = [...appTitles].sort();
    expect(appTitles).toEqual(sorted);
  });

  it('renders all sort options', () => {
    renderAllApps();
    expect(screen.getByText('Highest Rated')).toBeInTheDocument();
    expect(screen.getByText('Lowest Rated')).toBeInTheDocument();
    expect(screen.getByText('Most Downloads')).toBeInTheDocument();
    expect(screen.getByText('Largest Size')).toBeInTheDocument();
    expect(screen.getByText('Smallest Size')).toBeInTheDocument();
    expect(screen.getByText('Name (A-Z)')).toBeInTheDocument();
  });
});
