// utils/highlightText.js - Make it more robust
export const highlightText = (text, highlight) => {
  // Ensure text is a string
  const textStr = String(text || "");
  const highlightStr = String(highlight || "");

  if (!highlightStr.trim()) return textStr;

  try {
    const regex = new RegExp(
      `(${highlightStr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
      "gi"
    );
    const parts = textStr.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="text-highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  } catch (error) {
    // If regex fails (invalid characters), return original text
    console.warn("Highlight regex error:", error);
    return textStr;
  }
};

// Alternative version for more control
export const highlightMatches = (text, query, options = {}) => {
  const {
    caseSensitive = false,
    highlightClass = "text-highlight",
    wrapper: Wrapper = "span",
  } = options;

  if (!query.trim()) return <Wrapper>{text}</Wrapper>;

  const flags = caseSensitive ? "g" : "gi";
  const regex = new RegExp(
    `(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    flags
  );
  const parts = text.split(regex);

  return (
    <Wrapper>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark key={index} className={highlightClass}>
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </Wrapper>
  );
};
