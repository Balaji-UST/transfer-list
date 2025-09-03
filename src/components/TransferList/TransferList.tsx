import React, { useState } from 'react';
import ListView from '../ListView/ListView';
import ArrowButton from '../ArrowButton/ArrowButton';
import { TransferListItems } from '../../enum/transferListItems';
import './TransferList.css';

const TransferList: React.FC = () => {
  const [leftItems, setLeftItems] = useState<string[]>([
    TransferListItems.HTML,
    TransferListItems.Javascript,
    TransferListItems.Typescript,
    TransferListItems.CSS
  ]);

  const [rightItems, setRightItems] = useState<string[]>([
    TransferListItems.React,
    TransferListItems.Remix,
    TransferListItems.Next,
    TransferListItems.Angular
  ]);
  const [checkedLeft, setCheckedLeft] = useState<string[]>([]);
  const [checkedRight, setCheckedRight] = useState<string[]>([]);

  const moveRight = () => {
    setRightItems([...rightItems, ...checkedLeft]);
    setLeftItems(leftItems.filter(item => !checkedLeft.includes(item)));
    setCheckedLeft([]);
  };

  const moveLeft = () => {
    setLeftItems([...leftItems, ...checkedRight]);
    setRightItems(rightItems.filter(item => !checkedRight.includes(item)));
    setCheckedRight([]);
  };

  return (
    <div>
      <h1 style={{textAlign: 'center'}}>Transfer List</h1>
      <div className="transfer-container">
        <ListView type="Left List" items={leftItems} checkedList={checkedLeft} setCheckedList={setCheckedLeft} />
        <div className="button-box">
          <ArrowButton direction="right" onClick={moveRight} disabled={checkedLeft.length === 0} />
          <ArrowButton direction="left" onClick={moveLeft} disabled={checkedRight.length === 0} />
        </div>
        <ListView type="Right List" items={rightItems} checkedList={checkedRight} setCheckedList={setCheckedRight} />
      </div>
    </div>
  );
};

export default TransferList;