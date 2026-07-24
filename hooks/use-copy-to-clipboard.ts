"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

interface UseCopyToClipboardOptions {
  successMessage?: string;
  errorMessage?: string;
}

export function useCopyToClipboard(options: UseCopyToClipboardOptions = {}) {
  const { successMessage = "Copied to clipboard", errorMessage = "Failed to copy" } = options;
  const [copied, setCopied] = useState(false);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        toast.success(successMessage);
        window.setTimeout(() => setCopied(false), 1500);
      } catch {
        toast.error(errorMessage);
      }
    },
    [successMessage, errorMessage],
  );

  return { copy, copied };
}
