import { useCallback } from 'react';
import './ListView.css';

const ListView = (props: {type: string, items: string[], checkedList: string[], setCheckedList: React.Dispatch<React.SetStateAction<string[]>>}) => {
  const { type, items, checkedList, setCheckedList } = props;
  const handleCheckbox = useCallback((item: string) => {
    if (checkedList.includes(item)) {
      setCheckedList(checkedList.filter(i => i !== item));
    } else {
      setCheckedList([...checkedList, item]);
    }
  }, [checkedList, setCheckedList]);
  return (
    <div className="list-box">
      <h3>{type}</h3>
      <ul>
        {items.map((item: string) => (
          <li key={item}>
            <label>
              <input
                name={type}
                type="checkbox"
                value={item}
                checked={checkedList.includes(item)}
                onChange={() => handleCheckbox(item)}
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListView;