import { render, screen, fireEvent } from '@testing-library/react';
import TransferList from './TransferList';
import { TransferListItems } from '../../enum/transferListItems';

describe('TransferList Component', () => {
  beforeEach(() => {
    render(<TransferList />);
  });

  it('renders with correct headings', () => {
    expect(screen.getByText('Transfer List')).toBeInTheDocument();
    expect(screen.getByText('Left List')).toBeInTheDocument();
    expect(screen.getByText('Right List')).toBeInTheDocument();
  });

  it('renders initial left and right items', () => {
    const leftItems = [
      TransferListItems.HTML,
      TransferListItems.Javascript,
      TransferListItems.Typescript,
      TransferListItems.CSS
    ];
    const rightItems = [
      TransferListItems.React,
      TransferListItems.Remix,
      TransferListItems.Next,
      TransferListItems.Angular
    ];

    leftItems.forEach((item) => {
      expect(screen.getByLabelText(item)).toBeInTheDocument();
    });

    rightItems.forEach((item) => {
      expect(screen.getByLabelText(item)).toBeInTheDocument();
    });
  });

  it('disables arrow buttons when nothing is selected', () => {
    const rightArrow = screen.getByTitle('Move to Right') as HTMLButtonElement;
    const leftArrow = screen.getByTitle('Move to Left') as HTMLButtonElement;

    expect(rightArrow).toBeDisabled();
    expect(leftArrow).toBeDisabled();
  });

  it('enables right arrow and moves item from left to right', () => {
    const itemToMove = TransferListItems.HTML;

    const checkbox = screen.getByLabelText(itemToMove) as HTMLInputElement;
    fireEvent.click(checkbox);

    const rightArrow = screen.getByTitle('Move to Right');
    expect(rightArrow).toBeEnabled();
    fireEvent.click(rightArrow);

    expect(screen.getByLabelText(itemToMove)).toBeInTheDocument();
    const inputs = screen.getAllByLabelText(itemToMove);
    expect(inputs.length).toBe(1);
  });

  it('enables left arrow and moves item from right to left', () => {
    const itemToMove = TransferListItems.React;

    const checkbox = screen.getByLabelText(itemToMove) as HTMLInputElement;
    fireEvent.click(checkbox);

    const leftArrow = screen.getByTitle('Move to Left');
    expect(leftArrow).toBeEnabled();
    fireEvent.click(leftArrow);

    expect(screen.getByLabelText(itemToMove)).toBeInTheDocument();
    const inputs = screen.getAllByLabelText(itemToMove);
    expect(inputs.length).toBe(1);
  });
});