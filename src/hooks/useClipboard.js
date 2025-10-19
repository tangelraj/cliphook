import { useState } from "react";

export function useClipboard() {
  const [isCopied, setIsCopied] = useState(false);

  // Function to copy text
  const copy = async (text) => {
    if (!navigator.clipboard) {
      console.warn("Clipboard not supported");
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);

      // Reset the copied state after 2 seconds
      setTimeout(() => setIsCopied(false), 2000);
      return true;
    } catch (err) {
      console.error("Failed to copy:", err);
      setIsCopied(false);
      return false;
    }
  };

  return { copy, isCopied };
}
