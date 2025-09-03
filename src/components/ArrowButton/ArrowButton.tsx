import React from 'react';
import { ArrowButtonProps } from '../../types/transferList';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faArrowRight,
  IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import './ArrowButton.css';
const ArrowButton: React.FC<ArrowButtonProps> = ({ direction, onClick, disabled }) => {
    const icon: IconDefinition = direction === 'right' ? faArrowRight : faArrowLeft;
    const title = direction === 'right' ? 'Move to Right' : 'Move to Left';
    return (
      <button
        className="arrow-button"
        onClick={onClick}
        disabled={disabled}
        title={title}
      >
        <FontAwesomeIcon icon={icon} data-testid="arrow-icon" />
      </button>
    )
  }
  export default ArrowButton;