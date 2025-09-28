import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';


beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((msg) => {
    if (msg.includes("React Router Future Flag Warning")) return;
    console.warn(msg);
  });
});

afterAll(() => {
  console.warn.mockRestore();
});
describe("Header Component", () => {
  jest.mock('./hooks/useProducts', () => ({
    useProducts: () => ({
      data: null,
      loading: true,
      error: false,
    }),
  }));

  test('shows loading message when products are loading', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});

