// hooks/useComboBox.js
import { useState, useRef, useCallback } from "react";

export const useComboBox = (options = []) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [selectedValue, setSelectedValue] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // NEW: Add search query state
  const inputRef = useRef(null);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => {
    setIsOpen(false);
    setHighlightedIndex(-1);
  }, []);

  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  // NEW: Update search query
  const setQuery = useCallback(
    (query) => {
      setSearchQuery(query);
      if (query.length > 0) {
        open();
      }
    },
    [open]
  );

  const handleSelect = useCallback(
    (value, option) => {
      setSelectedValue(value);
      setSearchQuery(""); // NEW: Clear search on select
      close();
    },
    [close]
  );

  const handleInputFocus = useCallback(() => {
    open();
  }, [open]);

  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen && e.key !== "Escape") {
        open();
        return;
      }

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setHighlightedIndex((prev) =>
            prev < options.length - 1 ? prev + 1 : 0
          );
          break;

        case "ArrowUp":
          e.preventDefault();
          setHighlightedIndex((prev) =>
            prev <= 0 ? options.length - 1 : prev - 1
          );
          break;

        case "Enter":
          e.preventDefault();
          if (highlightedIndex >= 0 && options[highlightedIndex]) {
            handleSelect(
              options[highlightedIndex]?.value || options[highlightedIndex],
              options[highlightedIndex]
            );
          }
          break;

        case "Escape":
          e.preventDefault();
          close();
          break;
      }
    },
    [isOpen, options, highlightedIndex, handleSelect, close, open]
  );

  const getDropdownPosition = useCallback(() => {
    if (!inputRef.current) return { top: "100%", left: 0, right: 0 };

    const rect = inputRef.current.getBoundingClientRect();
    return {
      top: rect.height + 4,
      left: 0,
      right: 0,
      width: rect.width,
    };
  }, []);

  return {
    // State
    isOpen,
    highlightedIndex,
    selectedValue,
    searchQuery, // NEW: Expose search query

    // Refs
    inputRef,

    // Actions
    open,
    close,
    toggle,
    handleSelect,
    handleInputFocus,
    handleKeyDown,
    setHighlightedIndex,
    setSelectedValue,
    setQuery, // NEW: Expose setQuery

    // Utilities
    getDropdownPosition,
  };
};
