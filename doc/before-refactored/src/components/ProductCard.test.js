import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from './ProductCard';

describe('ProductCard Component', () => {
  const mockProduct = {
    id: 1,
    title: 'Test Product',
    price: 99.99,
    description: 'This is a sample product description that is quite long.',
    image: 'test-image.jpg',
  };

  const mockAddToCart = jest.fn();

  test('renders product details correctly', () => {
    render(<ProductCard product={mockProduct} onAddToCart={mockAddToCart} />);

    expect(screen.getByText(/test product/i)).toBeInTheDocument();
    expect(screen.getByText(/\$99\.99/)).toBeInTheDocument();
    expect(screen.getByAltText(/test product/i)).toBeInTheDocument();

    // Check truncated description
    const truncated = mockProduct.description.slice(0, 50) + '...';
    expect(screen.getByText(truncated)).toBeInTheDocument();
  });

  test('calls onAddToCart when button is clicked', () => {
    render(<ProductCard product={mockProduct} onAddToCart={mockAddToCart} />);

    const button = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(button);

    expect(mockAddToCart).toHaveBeenCalledTimes(1);
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});