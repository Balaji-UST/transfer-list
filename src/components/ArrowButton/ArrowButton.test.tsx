import { render, screen, fireEvent } from '@testing-library/react';
import ArrowButton from './ArrowButton';

describe('ArrowButton Component', () => {
  const mockOnClick = jest.fn();
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with direction right', () => {
    render(<ArrowButton direction="right" onClick={mockOnClick} disabled={false} />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('title', 'Move to Right');
  });

  it('renders correctly with direction left', () => {
    render(<ArrowButton direction="left" onClick={mockOnClick} disabled={false} />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('title', 'Move to Left');
  });

  it('calls onClick when clicked', () => {
    render(<ArrowButton direction="right" onClick={mockOnClick} disabled={false} />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });
});
