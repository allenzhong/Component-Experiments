// ContactInput.jsx
import React, { useState } from "react";
import ComboBox from "./ComboBox";
import { useComboBox } from "../hooks/useComboBox";
import "./ContactInput.css";

const countryCodes = [
  { value: "+1", label: "+1 (US)", flag: "🇺🇸" },
  { value: "+44", label: "+44 (UK)", flag: "🇬🇧" },
  { value: "+91", label: "+91 (IN)", flag: "🇮🇳" },
];

const ContactInput = ({ value = {}, onChange, ...props }) => {
  const [phoneNumber, setPhoneNumber] = useState(value.number || "");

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
  } = useComboBox(countryCodes);

  const handleCountrySelect = (value, option) => {
    handleSelect(value, option);
    onChange?.({ ...value, countryCode: value, country: option });
  };

  const handleNumberChange = (e) => {
    const newNumber = e.target.value;
    setPhoneNumber(newNumber);
    onChange?.({ ...value, number: newNumber });
  };

  const selectedCountry = countryCodes.find(
    (country) => country.value === value.countryCode
  );

  return (
    <div className="contact-input">
      <div className="contact-input__wrapper">
        {/* Country Code Selector */}
        <div className="contact-input__country">
          <input
            ref={inputRef}
            type="text"
            value={selectedCountry?.label || ""}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            placeholder="Code"
            className="contact-input__country-input"
            readOnly
          />

          <ComboBox
            isOpen={isOpen}
            onClose={close}
            onSelect={handleCountrySelect}
            options={countryCodes}
            highlightedIndex={highlightedIndex}
            onHighlightedIndexChange={setHighlightedIndex}
            selectedValue={value.countryCode}
            position={getDropdownPosition()}
            className="contact-input__dropdown"
            renderOption={(option, { isHighlighted }) => (
              <div className="contact-option">
                <span className="contact-option__flag">{option.flag}</span>
                <span className="contact-option__label">{option.label}</span>
              </div>
            )}
          />
        </div>

        {/* Phone Number Input */}
        <input
          type="tel"
          value={phoneNumber}
          onChange={handleNumberChange}
          placeholder="Phone number"
          className="contact-input__number"
          {...props}
        />
      </div>
    </div>
  );
};

export default ContactInput;
