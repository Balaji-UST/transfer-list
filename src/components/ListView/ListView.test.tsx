import { render, screen, fireEvent } from '@testing-library/react';
import ListView from './ListView';
import { TransferListItems } from '../../enum/transferListItems';

describe('ListView Component', () => {
  const defaultProps = {
    type: 'Left List',
    items: [TransferListItems.HTML, TransferListItems.Javascript, TransferListItems.Typescript, TransferListItems.CSS],
    checkedList: [TransferListItems.Javascript],
    setCheckedList: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders component with title', () => {
    render(<ListView {...defaultProps} />);
    expect(screen.getByText('Left List')).toBeInTheDocument();
  });

  it('renders all items in the list', () => {
    render(<ListView {...defaultProps} />);
    defaultProps.items.forEach(item => {
      expect(screen.getByLabelText(item)).toBeInTheDocument();
    });
  });

  it('checkbox is checked if item is in checkedList', () => {
    render(<ListView {...defaultProps} />);
    const checkedInput = screen.getByLabelText(TransferListItems.Javascript) as HTMLInputElement;
    expect(checkedInput.checked).toBe(true);

    const uncheckedInput = screen.getByLabelText(TransferListItems.HTML) as HTMLInputElement;
    expect(uncheckedInput.checked).toBe(false);
  });

  it('calls setCheckedList with item removed if already checked', () => {
    const mockSetCheckedList = jest.fn();
    render(
      <ListView
        {...defaultProps}
        checkedList={[TransferListItems.HTML, TransferListItems.Javascript, TransferListItems.Typescript, TransferListItems.CSS]}
        setCheckedList={mockSetCheckedList}
      />
    );
    const checkbox = screen.getByLabelText(TransferListItems.Javascript);
    fireEvent.click(checkbox);

    expect(mockSetCheckedList).toHaveBeenCalledWith([TransferListItems.HTML, TransferListItems.Typescript, TransferListItems.CSS]);
  });

  it('calls setCheckedList with item added if not already checked', () => {
    const mockSetCheckedList = jest.fn();
    render(
      <ListView
        {...defaultProps}
        checkedList={[TransferListItems.Javascript]}
        setCheckedList={mockSetCheckedList}
      />
    );
    const checkbox = screen.getByLabelText(TransferListItems.HTML);
    fireEvent.click(checkbox);

    expect(mockSetCheckedList).toHaveBeenCalledWith([TransferListItems.Javascript, TransferListItems.HTML]);
  });
});
