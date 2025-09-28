import { render, screen } from '@testing-library/react';
import Home from '../pages/Home';

const mockProducts = [
   {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://equalexperts.github.io/frontend-take-home-test-data/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": {
      "rate": 3.9,
      "count": 120
    }
  }
];

const mockAddToCart = jest.fn();

describe('Home Component', () => {
    test('renders heading', () => {
        render(<Home products={mockProducts} addToCart={mockAddToCart} />);
        expect(screen.getByRole('heading', { name: /products/i })).toBeInTheDocument();
    });

    test('renders product names', () => {
        render(<Home products={mockProducts} addToCart={mockAddToCart} />);
        expect(screen.getByText(/Fjallraven/i)).toBeInTheDocument();
        expect(screen.getByText(/Fjallraven /i)).toBeInTheDocument();
    });
});
