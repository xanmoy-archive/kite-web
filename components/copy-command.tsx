"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyCommandProps {
  command: string;
}

export default function CopyCommand({
  command,
}: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className="command-copy"
      aria-label="Copy command"
      onClick={copyCommand}
    >
      {copied ? (
        <>
          <Check size={14} />
          Copied
        </>
      ) : (
        <>
          <Copy size={14} />
          Copy
        </>
      )}
    </button>
  );
}