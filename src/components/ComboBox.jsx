// ComboBox.jsx
import React, { useRef, useEffect, useId, useState, useCallback } from "react";
import { highlightText } from "../utils/highlightText";
import { getOptionText } from "../utils/optionUtils";
import "./ComboBox.css";

const ComboBox = ({
  options = [],
  isOpen = false,
  onClose,
  onSelect,
  highlightedIndex = -1,
  onHighlightedIndexChange,
  selectedValue,
  searchQuery = "",
  loading = false,
  renderOption,
  getOptionLabel = (option) => option?.label || option,
  getOptionValue = (option) => option?.value || option,
  filterFunction,
  highlightMatches = true,
  position = { top: "100%", left: 0, right: 0 },
  className = "",
  ...props
}) => {
  const [filteredOptions, setFilteredOptions] = useState(options);
  const listboxRef = useRef(null);
  const componentId = useId();

  // Safe text extraction for filtering
  const getOptionTextForFilter = useCallback(
    (option) => {
      return getOptionText(option, getOptionLabel);
    },
    [getOptionLabel]
  );

  // Filter options when options or filterFunction changes
  useEffect(() => {
    if (filterFunction) {
      setFilteredOptions(filterFunction(searchQuery, options));
    } else {
      // Use safe text extraction for filtering
      const filtered = options.filter((option) => {
        const labelText = getOptionTextForFilter(option);
        return labelText.toLowerCase().includes(searchQuery.toLowerCase());
      });
      setFilteredOptions(filtered);
    }
  }, [options, filterFunction, searchQuery, getOptionTextForFilter]);

  // Scroll highlighted option into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listboxRef.current) {
      const options = listboxRef.current.querySelectorAll(".combo-box__option");
      if (options[highlightedIndex]) {
        options[highlightedIndex].scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
      }
    }
  }, [highlightedIndex]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (listboxRef.current && !listboxRef.current.contains(event.target)) {
        onClose?.();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, onClose]);

  const handleOptionSelect = (option) => {
    onSelect?.(getOptionValue(option), option);
    onClose?.();
  };

  const handleOptionMouseEnter = (index) => {
    onHighlightedIndexChange?.(index);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={listboxRef}
      id={`${componentId}-listbox`}
      className={`combo-box__dropdown ${className}`}
      style={{
        position: "absolute",
        ...position,
      }}
      role="listbox"
      {...props}
    >
      {loading ? (
        <div className="combo-box__loading">Loading...</div>
      ) : filteredOptions.length === 0 ? (
        <div className="combo-box__no-results">No options found</div>
      ) : (
        filteredOptions.map((option, index) => (
          <ComboBoxOption
            key={getOptionValue(option)}
            option={option}
            index={index}
            isHighlighted={index === highlightedIndex}
            isSelected={selectedValue === getOptionValue(option)}
            onSelect={handleOptionSelect}
            onMouseEnter={handleOptionMouseEnter}
            renderOption={renderOption}
            getOptionLabel={getOptionLabel}
            getOptionTextForFilter={getOptionTextForFilter} // Pass the safe function
            searchQuery={searchQuery}
            highlightMatches={highlightMatches}
            id={`${componentId}-option-${index}`}
          />
        ))
      )}
    </div>
  );
};

// Updated ComboBoxOption with safe text handling
const ComboBoxOption = ({
  option,
  index,
  isHighlighted,
  isSelected,
  onSelect,
  onMouseEnter,
  renderOption,
  getOptionLabel,
  getOptionTextForFilter, // NEW: Safe text function
  searchQuery,
  highlightMatches,
  id,
}) => {
  const handleClick = () => onSelect(option);
  const handleMouseEnter = () => onMouseEnter(index);

  // Use safe text extraction for highlighting
  const labelText = getOptionTextForFilter(option);
  const displayContent =
    highlightMatches && searchQuery
      ? highlightText(labelText, searchQuery)
      : getOptionLabel(option); // Use original getOptionLabel for display

  return (
    <div
      id={id}
      role="option"
      aria-selected={isHighlighted || isSelected}
      className={`combo-box__option ${
        isHighlighted ? "combo-box__option--highlighted" : ""
      } ${isSelected ? "combo-box__option--selected" : ""}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
    >
      {renderOption
        ? renderOption(option, {
            isHighlighted,
            isSelected,
            searchQuery,
            labelText,
          })
        : displayContent}
    </div>
  );
};

export default ComboBox;
