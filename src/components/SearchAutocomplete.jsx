// SearchAutocomplete.jsx
import React, { useState, useMemo } from "react";
import ComboBox from "./ComboBox";
import { useComboBox } from "../hooks/useComboBox";
import "./SearchAutocomplete.css";

const SearchAutocomplete = ({
  data = [],
  searchKeys = [],
  onSelect,
  onSearch,
  placeholder = "Search...",
  highlightMatches = true,
  ...props
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredOptions = useMemo(() => {
    if (!searchTerm) return data;

    return data.filter((item) =>
      searchKeys.some((key) =>
        String(item[key] || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm, searchKeys]);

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
    searchQuery, // NEW: Get search query from hook
    setQuery, // NEW: Set search query
  } = useComboBox(filteredOptions);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setQuery(value); // NEW: Update search query in hook
    onSearch?.(value);
    if (value.length > 0) {
      open();
    } else {
      close();
    }
  };

  const handleOptionSelect = (value, option) => {
    handleSelect(value, option);
    setSearchTerm(option.name || option.label || "");
    setQuery(""); // NEW: Clear search query
    onSelect?.(value, option);
    close();
  };

  return (
    <div className="search-autocomplete">
      <div className="search-autocomplete__input-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="search-autocomplete__input"
          {...props}
        />
      </div>

      <ComboBox
        isOpen={isOpen && searchTerm.length > 0}
        onClose={close}
        onSelect={handleOptionSelect}
        options={filteredOptions}
        highlightedIndex={highlightedIndex}
        onHighlightedIndexChange={setHighlightedIndex}
        searchQuery={searchQuery} // NEW: Pass search query for highlighting
        highlightMatches={highlightMatches} // NEW: Control highlighting
        position={getDropdownPosition()}
        className="search-autocomplete__dropdown"
        renderOption={(option, { isHighlighted, searchQuery }) => (
          <div className="search-option">
            <div className="search-option__title">
              {highlightMatches && searchQuery
                ? // Use the highlight utility in custom render
                  highlightText(option.name || option.title, searchQuery)
                : option.name || option.title}
            </div>
            {option.description && (
              <div className="search-option__description">
                {highlightMatches && searchQuery
                  ? highlightText(option.description, searchQuery)
                  : option.description}
              </div>
            )}
          </div>
        )}
      />
    </div>
  );
};

// Helper function for SearchAutocomplete
const highlightText = (text, highlight) => {
  if (!highlight.trim()) return text;

  const regex = new RegExp(
    `(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi"
  );
  const parts = text.split(regex);

  return parts.map((part, index) =>
    regex.test(part) ? (
      <mark key={index} className="text-highlight">
        {part}
      </mark>
    ) : (
      part
    )
  );
};

export default SearchAutocomplete;
