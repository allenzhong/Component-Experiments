// Select.jsx - Complete Select component
import React, { useState } from "react";
import ComboBox from "./ComboBox";
import { useComboBox } from "../hooks/useComboBox";
import "./Select.css";

const Select = ({
  options = [],
  value,
  onChange,
  placeholder = "Select...",
  disabled = false,
  ...props
}) => {
  const [inputValue, setInputValue] = useState("");

  const {
    isOpen,
    highlightedIndex,
    inputRef,
    open,
    close,
    handleSelect,
    handleInputFocus,
    handleKeyDown,
    setHighlightedIndex,
    getDropdownPosition,
  } = useComboBox(options);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleOptionSelect = (value, option) => {
    handleSelect(value, option);
    setInputValue(option.label || option);
    onChange?.(value, option);
  };

  const selectedOption = options.find((opt) => (opt.value || opt) === value);

  return (
    <div className="select" data-disabled={disabled}>
      <div className="select__input-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={inputValue || selectedOption?.label || selectedOption || ""}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="select__input"
          readOnly // Makes it behave like a traditional select
        />

        <button
          type="button"
          className="select__toggle"
          onClick={open}
          disabled={disabled}
          aria-label="Toggle dropdown"
        >
          ▼
        </button>
      </div>

      <ComboBox
        isOpen={isOpen}
        onClose={close}
        onSelect={handleOptionSelect}
        options={options}
        highlightedIndex={highlightedIndex}
        onHighlightedIndexChange={setHighlightedIndex}
        selectedValue={value}
        position={getDropdownPosition()}
        {...props}
      />
    </div>
  );
};

export default Select;
