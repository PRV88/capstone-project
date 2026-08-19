/**
 * renderWithProviders — wraps a component in a Redux Provider + MemoryRouter.
 * Pass preloadedState to seed the store with specific data.
 */
import React from 'react';
import { render } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import booksReducer from '../../store/booksSlice';
import cartReducer from '../../store/cartSlice';
import wishlistReducer from '../../store/wishlistSlice';
import userReducer from '../../store/userSlice';

export function renderWithProviders(ui, { preloadedState = {}, initialEntries = ['/'] } = {}) {
  const store = configureStore({
    reducer: {
      books: booksReducer,
      cart: cartReducer,
      wishlist: wishlistReducer,
      user: userReducer,
    },
    preloadedState,
  });

  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
      </Provider>
    );
  }

  return { store, ...render(ui, { wrapper: Wrapper }) };
}

/** A minimal book object sufficient for most component tests */
export const mockBook = {
  id: 'test-book-1',
  title: 'Test Book Title',
  author: 'Test Author',
  price: 299,
  description: 'A short description for testing.',
  format: 'Paperback',
  tags: ['Fiction'],
  coverStyle: 'test-book-1',
  deliveryDate: 'Delivery by Mon, 21 Jul',
};
