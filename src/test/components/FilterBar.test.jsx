import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterBar from '../../components/books/FilterBar';
import { renderWithProviders } from '../utils/renderWithProviders';

function renderFilterBar(overrides = {}) {
  const props = {
    searchQuery: '',
    setSearchQuery: vi.fn(),
    selectedFormat: 'All',
    setSelectedFormat: vi.fn(),
    selectedLanguage: 'All',
    setSelectedLanguage: vi.fn(),
    priceRange: 'All',
    setPriceRange: vi.fn(),
    sortBy: 'Relevance',
    setSortBy: vi.fn(),
    ...overrides,
  };
  return { props, ...renderWithProviders(<FilterBar {...props} />) };
}

describe('FilterBar', () => {
  it('FC-FLT-01: typing in search box calls setSearchQuery', async () => {
    const { props } = renderFilterBar();
    const input = screen.getByPlaceholderText(/search you want to read/i);
    await userEvent.type(input, 'dune');
    expect(props.setSearchQuery).toHaveBeenCalled();
  });

  it('FC-FLT-02: changing Language calls setSelectedLanguage with correct value', async () => {
    const { props } = renderFilterBar();
    // The Language select is the first combobox — identified by its unique options
    const languageSelect = screen.getByRole('combobox', { name: (_, el) =>
      Array.from(el.options).some((o) => o.value === 'English')
        && Array.from(el.options).some((o) => o.value === 'Hindi')
        && el.options.length === 3
    });
    await userEvent.selectOptions(languageSelect, 'Hindi');
    expect(props.setSelectedLanguage).toHaveBeenCalledWith('Hindi');
  });

  it('FC-FLT-03: changing Format calls setSelectedFormat with correct value', async () => {
    const { props } = renderFilterBar();
    // Format select is identified by having a 'Paperback' option
    const formatSelect = screen.getByRole('combobox', { name: (_, el) =>
      Array.from(el.options).some((o) => o.value === 'Paperback')
    });
    await userEvent.selectOptions(formatSelect, 'eBook');
    expect(props.setSelectedFormat).toHaveBeenCalledWith('eBook');
  });

  it('FC-FLT-04: changing Price Range calls setPriceRange with correct value', async () => {
    const { props } = renderFilterBar();
    // Price range select identified by having 'under200' option
    const priceSelect = screen.getByRole('combobox', { name: (_, el) =>
      Array.from(el.options).some((o) => o.value === 'under200')
    });
    await userEvent.selectOptions(priceSelect, 'under200');
    expect(props.setPriceRange).toHaveBeenCalledWith('under200');
  });

  it('FC-FLT-05: changing Sort By calls setSortBy with correct value', async () => {
    const { props } = renderFilterBar();
    // Sort select identified by having 'PriceLowHigh' option
    const sortSelect = screen.getByRole('combobox', { name: (_, el) =>
      Array.from(el.options).some((o) => o.value === 'PriceLowHigh')
    });
    await userEvent.selectOptions(sortSelect, 'PriceLowHigh');
    expect(props.setSortBy).toHaveBeenCalledWith('PriceLowHigh');
  });
});
