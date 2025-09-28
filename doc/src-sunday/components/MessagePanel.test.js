import { render, screen } from '@testing-library/react';
import MessagePanel from './MessagePanel';

describe('MessagePanel Component', () => {
  const mockClose = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('does not render when message is null', () => {
    render(<MessagePanel message={null} closeMessagePanel={mockClose} />);
    expect(screen.queryByText(/.+/)).not.toBeInTheDocument();
  });

  test('renders message when provided', () => {
    render(<MessagePanel message="Test Message" closeMessagePanel={mockClose} />);
    expect(screen.getByText(/test message/i)).toBeInTheDocument();
  });
  
});