// App.js - New Highlighting Demo Section (Fixed)
import React, { useState } from 'react';
import ComboBox from './components/ComboBox';
import { useComboBox } from './hooks/useComboBox';
import { highlightText } from './utils/highlightText';
import './App.css';

const App = () => {
  const products = [
    { id: 1, name: 'MacBook Pro', category: 'Electronics', description: 'Apple laptop computer' },
    { id: 2, name: 'iPhone 15', category: 'Electronics', description: 'Apple smartphone' },
    { id: 3, name: 'AirPods Pro', category: 'Electronics', description: 'Wireless earbuds' },
    { id: 4, name: 'iPad Air', category: 'Electronics', description: 'Apple tablet computer' },
    { id: 5, name: 'Apple Watch', category: 'Electronics', description: 'Smart watch' },
    { id: 6, name: 'Samsung Galaxy', category: 'Electronics', description: 'Android smartphone' },
    { id: 7, name: 'Microsoft Surface', category: 'Electronics', description: 'Windows tablet' },
    { id: 8, name: 'Sony Headphones', category: 'Electronics', description: 'Noise cancelling headphones' },
  ];

  // Standalone ComboBox with highlighting - FIXED
  const highlightingComboBox = useComboBox(products);

  return (
    <div className="app">
      {/* ... other sections ... */}

      {/* New Section: Highlighting Demo - FIXED */}
      <section className="demo-section">
        <h2>7. Text Highlighting Demo</h2>
        <p>Matching characters are highlighted in the dropdown options - Fixed Version</p>
        
        <div className="demo-container">
          <div className="input-group">
            <input
              ref={highlightingComboBox.inputRef}
              type="text"
              value={highlightingComboBox.searchQuery}
              onChange={(e) => {
                highlightingComboBox.setQuery(e.target.value);
              }}
              onFocus={highlightingComboBox.handleInputFocus}
              onKeyDown={highlightingComboBox.handleKeyDown}
              placeholder="Type 'apple', 'pro', or 'phone' to see highlighting..."
              className="demo-input"
            />
            
            <ComboBox
              isOpen={highlightingComboBox.isOpen && highlightingComboBox.searchQuery.length > 0}
              onClose={highlightingComboBox.close}
              onSelect={(value, option) => {
                highlightingComboBox.handleSelect(value, option);
                console.log('Selected with highlighting:', option);
              }}
              options={products}
              highlightedIndex={highlightingComboBox.highlightedIndex}
              onHighlightedIndexChange={highlightingComboBox.setHighlightedIndex}
              selectedValue={highlightingComboBox.selectedValue}
              searchQuery={highlightingComboBox.searchQuery}
              highlightMatches={true}
              position={highlightingComboBox.getDropdownPosition()}
              className="highlight-demo-dropdown"
              getOptionLabel={(product) => product.name} // Returns string - FIXED
              getOptionValue={(product) => product.id}
              renderOption={(product, { isHighlighted, searchQuery }) => (
                <div className={`highlight-option ${isHighlighted ? 'highlight-option--active' : ''}`}>
                  <div className="highlight-option__name">
                    {searchQuery ? (
                      highlightText(product.name, searchQuery)
                    ) : (
                      product.name
                    )}
                  </div>
                  <div className="highlight-option__category">
                    Category: {product.category}
                  </div>
                  <div className="highlight-option__description">
                    {searchQuery ? (
                      highlightText(product.description, searchQuery)
                    ) : (
                      product.description
                    )}
                  </div>
                </div>
              )}
            />
          </div>

          <div className="demo-state">
            <div className="state-item">
              <strong>Search Query:</strong> 
              <span className="state-value">{highlightingComboBox.searchQuery || '(empty)'}</span>
            </div>
            
            <div className="state-item">
              <strong>Results Found:</strong> 
              <span className="state-value">
                {highlightingComboBox.isOpen ? 
                  products.filter(p => 
                    p.name.toLowerCase().includes(highlightingComboBox.searchQuery.toLowerCase()) ||
                    p.description.toLowerCase().includes(highlightingComboBox.searchQuery.toLowerCase())
                  ).length : 0}
              </span>
            </div>
            
            <div className="state-item">
              <strong>Selected Product:</strong>
              <div className="state-value">
                {highlightingComboBox.selectedValue ? 
                  products.find(p => p.id === highlightingComboBox.selectedValue)?.name : 
                  'None'}
              </div>
            </div>

            <div className="state-item">
              <strong>Current State:</strong>
              <pre className="state-code">
                {JSON.stringify({
                  isOpen: highlightingComboBox.isOpen,
                  highlightedIndex: highlightingComboBox.highlightedIndex,
                  selectedValue: highlightingComboBox.selectedValue,
                  searchQuery: highlightingComboBox.searchQuery
                }, null, 2)}
              </pre>
            </div>
          </div>
        </div>

        {/* Additional examples with different configurations */}
        <div className="demo-subsection">
          <h3>More Highlighting Examples</h3>
          
          <div className="example-grid">
            {/* Example 1: Simple highlighting without custom render */}
            <div className="example-item">
              <h4>Simple Text Highlighting</h4>
              <SimpleHighlightExample />
            </div>

            {/* Example 2: Multiple field highlighting */}
            <div className="example-item">
              <h4>Multi-field Search</h4>
              <MultiFieldHighlightExample />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Simple Highlighting Example Component
const SimpleHighlightExample = () => {
  const fruits = [
    'Apple', 'Banana', 'Orange', 'Grape', 'Strawberry', 'Watermelon',
    'Pineapple', 'Blueberry', 'Raspberry', 'Blackberry'
  ];

  const comboBox = useComboBox(fruits);

  return (
    <div className="example-input-group">
      <input
        ref={comboBox.inputRef}
        type="text"
        value={comboBox.searchQuery}
        onChange={(e) => comboBox.setQuery(e.target.value)}
        onFocus={comboBox.handleInputFocus}
        onKeyDown={comboBox.handleKeyDown}
        placeholder="Search fruits..."
        className="example-input"
      />
      
      <ComboBox
        isOpen={comboBox.isOpen && comboBox.searchQuery.length > 0}
        onClose={comboBox.close}
        onSelect={(value) => {
          comboBox.handleSelect(value, value);
          console.log('Selected fruit:', value);
        }}
        options={fruits}
        highlightedIndex={comboBox.highlightedIndex}
        onHighlightedIndexChange={comboBox.setHighlightedIndex}
        searchQuery={comboBox.searchQuery}
        highlightMatches={true}
        position={comboBox.getDropdownPosition()}
        className="example-dropdown"
        getOptionLabel={(fruit) => fruit} // Simple string return
      />
    </div>
  );
};

// Multi-field Highlighting Example
const MultiFieldHighlightExample = () => {
  const employees = [
    { id: 1, name: 'John Smith', role: 'Software Engineer', department: 'Engineering' },
    { id: 2, name: 'Jane Doe', role: 'Product Manager', department: 'Product' },
    { id: 3, name: 'Bob Johnson', role: 'UX Designer', department: 'Design' },
    { id: 4, name: 'Alice Brown', role: 'Data Scientist', department: 'Analytics' },
    { id: 5, name: 'Charlie Wilson', role: 'DevOps Engineer', department: 'Engineering' },
    { id: 6, name: 'Diana Lee', role: 'Frontend Developer', department: 'Engineering' },
  ];

  const comboBox = useComboBox(employees);

  return (
    <div className="example-input-group">
      <input
        ref={comboBox.inputRef}
        type="text"
        value={comboBox.searchQuery}
        onChange={(e) => comboBox.setQuery(e.target.value)}
        onFocus={comboBox.handleInputFocus}
        onKeyDown={comboBox.handleKeyDown}
        placeholder="Search by name, role, or department..."
        className="example-input"
      />
      
      <ComboBox
        isOpen={comboBox.isOpen && comboBox.searchQuery.length > 0}
        onClose={comboBox.close}
        onSelect={(value, employee) => {
          comboBox.handleSelect(value, employee);
          console.log('Selected employee:', employee);
        }}
        options={employees}
        highlightedIndex={comboBox.highlightedIndex}
        onHighlightedIndexChange={comboBox.setHighlightedIndex}
        searchQuery={comboBox.searchQuery}
        highlightMatches={true}
        position={comboBox.getDropdownPosition()}
        className="example-dropdown"
        getOptionLabel={(employee) => employee.name} // Returns string for filtering
        getOptionValue={(employee) => employee.id}
        renderOption={(employee, { isHighlighted, searchQuery }) => (
          <div className="employee-option">
            <div className="employee-option__name">
              {searchQuery ? highlightText(employee.name, searchQuery) : employee.name}
            </div>
            <div className="employee-option__role">
              Role: {searchQuery ? highlightText(employee.role, searchQuery) : employee.role}
            </div>
            <div className="employee-option__department">
              Dept: {searchQuery ? highlightText(employee.department, searchQuery) : employee.department}
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default App;