import { render, screen } from '@testing-library/react';
import Cart from './Cart';

describe('Cart Component', () => {
  const mockCartItems = [
    {
      id: 1,
      title: 'Product A',
      price: 100,
      qty: 2,
      image: 'product-a.jpg',
    },
    {
      id: 2,
      title: 'Product B',
      price: 50,
      qty: 1,
      image: 'product-b.jpg',
    },
  ];

  test('renders item list with correct details', () => {
    render(<Cart cartItems={mockCartItems} />);

    expect(screen.getByText(/item list/i)).toBeInTheDocument();
    expect(screen.getByText(/product a/i)).toBeInTheDocument();
    expect(screen.getByText(/2 × \$100/)).toBeInTheDocument();
    expect(screen.getByText(/product b/i)).toBeInTheDocument();
    expect(screen.getByText(/1 × \$50/)).toBeInTheDocument();
  });

  test('renders order summary with correct totals', () => {
    render(<Cart cartItems={mockCartItems} />);

    // Total products = 2 + 1 = 3
    expect(screen.getByText(/products \(3\)/i)).toBeInTheDocument();

    // Subtotal = (2×100) + (1×50) = 250
    expect(screen.getByText(/\$250\.00/)).toBeInTheDocument();

    // Shipping = 30
    expect(screen.getByText(/\$30/)).toBeInTheDocument();

    // Total = 250 + 30 = 280
    expect(screen.getByText(/\$280\.00/)).toBeInTheDocument();
  });  
});