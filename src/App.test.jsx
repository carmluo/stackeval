import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app header', () => {
  render(<App />);
  const headings = screen.getAllByText(/StackEval AI/i);
  expect(headings.length).toBeGreaterThan(0);
});

test('renders API key input section when no key is set', () => {
  render(<App />);
  const keyInput = screen.getByPlaceholderText(/sk-/i);
  expect(keyInput).toBeInTheDocument();
});
