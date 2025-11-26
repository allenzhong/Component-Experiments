// utils/optionUtils.js
export const getOptionText = (option, getOptionLabel) => {
    try {
      const result = getOptionLabel(option);
      
      // If it's a string, return it
      if (typeof result === 'string') {
        return result;
      }
      
      // If it's a React element, try to extract text content
      if (result && typeof result === 'object') {
        // Handle React elements by looking for props.children
        if (result.props && result.props.children) {
          return extractTextFromChildren(result.props.children);
        }
        // Fallback for other object types
        return String(result);
      }
      
      // For numbers, booleans, etc.
      return String(result);
    } catch (error) {
      // Ultimate fallback
      if (typeof option === 'string') return option;
      if (option?.label) return String(option.label);
      return String(option);
    }
  };
  
  // Helper to extract text from React children (can be nested)
  const extractTextFromChildren = (children) => {
    if (typeof children === 'string') return children;
    if (Array.isArray(children)) {
      return children.map(child => extractTextFromChildren(child)).join('');
    }
    if (children && typeof children === 'object' && children.props) {
      return extractTextFromChildren(children.props.children);
    }
    return String(children);
  };