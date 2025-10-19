import React, { useState } from "react";
import { useClipboard } from "../hooks/useClipboard";

export default function UseClipboardDemo() {
  const [text, setText] = useState("Hello, copy me!");
  const { copy, isCopied } = useClipboard();

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md text-center space-y-4">
      <h1 className="text-xl font-bold">useClipboard Demo</h1>
      <input
        className="border border-gray-300 rounded px-4 py-2 w-full"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        className={`px-4 py-2 rounded text-white ${
          isCopied ? "bg-green-500" : "bg-blue-500 hover:bg-blue-600"
        }`}
        onClick={() => copy(text)}
      >
        {isCopied ? "Copied!" : "Copy Text"}
      </button>
    </div>
  );
}
