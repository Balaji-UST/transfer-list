import { render, screen, cleanup  } from '@testing-library/react';
import App from './App';

jest.mock('./components/TransferList/TransferList', () => () => <div>Transfer List Page</div>);
beforeEach(() => {
  cleanup();
});
describe('App routing', () => {
  it('renders component on "/*"', () => {
    render(
        <App />
    );
    expect(screen.getByText('Transfer List Page')).toBeInTheDocument();
  });
});