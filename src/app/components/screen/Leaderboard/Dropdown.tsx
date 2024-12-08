import { useState } from "react";

type DropdownProps = {
  items: string[];
  onSelect: (item: string) => void;
};

const Dropdown: React.FC<DropdownProps> = ({ items, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(items[0]);

  const handleSelect = (item: string) => {
    setSelectedItem(item);
    onSelect(item);
    setIsOpen(false);
  };

  return (
    <div className="relative w-[71px]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-[71px] h-[26px] bg-[#293557]/[50%]  border-[.5px] border-white/[20%] rounded-[2px] text-[10px] font-medium tracking-[-1%] text-white focus:outline-none focus:ring focus:ring-blue-300 flex items-center uppercase justify-center gap-1"
      >
        {selectedItem}
        <span>▼</span>
      </button>
      {isOpen && (
        <ul className="absolute  left-[-53px] w-[124px] mt-1 z-50 bg-[#1A2133] border rounded shadow-lg">
          {items.map((item, index) => (
            <li
              key={index}
              onClick={() => handleSelect(item)}
              className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
