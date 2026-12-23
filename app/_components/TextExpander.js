"use client";

import { useState } from "react";

function TextExpander({ children }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const words = children.split(" ");
  const displayText =
    isExpanded || words.length <= 40
      ? children
      : words.slice(0, 40).join(" ") + "...";

  return (
    <span>
      {displayText}{" "}
      {words.length > 40 && (
        <button
          type="button"
          aria-expanded={isExpanded}
          className="text-primary-700 border-b border-primary-700 leading-3 pb-1"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? "Show less" : "Show more"}
        </button>
      )}
    </span>
  );
}

export default TextExpander;
