import { render, screen } from '@testing-library/react';
import NotFound from './NotFound';

describe('notFound Component', () => {
  it('renders the 404 page', () => {
    render(<NotFound />);
    expect(screen.getByText(/404 - Page Not Found/i)).toBeInTheDocument();
  });
});