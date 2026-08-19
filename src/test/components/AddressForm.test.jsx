import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddressForm from '../../components/checkout/AddressForm';
import { renderWithProviders } from '../utils/renderWithProviders';

describe('AddressForm', () => {
  it('FC-ADR-01: renders all address input fields', () => {
    renderWithProviders(<AddressForm />);
    expect(screen.getByPlaceholderText('First Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Last Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('e-mail')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('City')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('000000')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('State')).toBeInTheDocument();
  });

  it('FC-ADR-02: typing in First Name updates field value', async () => {
    renderWithProviders(<AddressForm />);
    const firstNameInput = screen.getByPlaceholderText('First Name');
    await userEvent.type(firstNameInput, 'Jane');
    expect(firstNameInput).toHaveValue('Jane');
  });

  it('FC-ADR-03: checking "Use Saved Address" fills form with preset data', async () => {
    renderWithProviders(<AddressForm />);
    const checkbox = screen.getByRole('checkbox', { name: /use saved address/i });
    await userEvent.click(checkbox);
    expect(screen.getByPlaceholderText('First Name')).toHaveValue('John');
    expect(screen.getByPlaceholderText('City')).toHaveValue('Mumbai');
    expect(screen.getByPlaceholderText('000000')).toHaveValue('400001');
  });

  it('FC-ADR-04: typing in Pin field updates its value', async () => {
    renderWithProviders(<AddressForm />);
    const pinInput = screen.getByPlaceholderText('000000');
    await userEvent.type(pinInput, '560001');
    expect(pinInput).toHaveValue('560001');
  });

  it('FC-ADR-05: country select defaults to India', () => {
    renderWithProviders(<AddressForm />);
    // Select the country combobox by its unique option values
    const countrySelect = screen.getByRole('combobox', { name: (_, el) =>
      Array.from(el.options).some((o) => o.value === 'United States')
        && Array.from(el.options).some((o) => o.value === 'United Kingdom')
    });
    expect(countrySelect).toHaveValue('India');
  });
});
