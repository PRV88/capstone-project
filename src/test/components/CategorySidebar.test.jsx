import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CategorySidebar from '../../components/books/CategorySidebar';
import { renderWithProviders } from '../utils/renderWithProviders';

describe('CategorySidebar', () => {
  it('FC-CAT-01: renders all category buttons', () => {
    const onSelect = vi.fn();
    renderWithProviders(
      <CategorySidebar selectedCategory="All" onSelectCategory={onSelect} />
    );
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Romance' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Science Fiction' })).toBeInTheDocument();
  });

  it('FC-CAT-02: calls onSelectCategory with the clicked category', async () => {
    const onSelect = vi.fn();
    renderWithProviders(
      <CategorySidebar selectedCategory="All" onSelectCategory={onSelect} />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Fantasy' }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(onSelect).toHaveBeenCalledWith('Fantasy');
  });

  it('FC-CAT-03: selected category button has active styling class', () => {
    const onSelect = vi.fn();
    renderWithProviders(
      <CategorySidebar selectedCategory="Romance" onSelectCategory={onSelect} />
    );
    const activeBtn = screen.getByRole('button', { name: 'Romance' });
    // Active buttons have font-bold class (as per component implementation)
    expect(activeBtn).toHaveClass('font-bold');
  });
});
