"use client";

import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/**
 * Copies an email address with a visible confirmation. Keyboard-operable and
 * independent of hover. Used only when a real address exists.
 */
export function CopyEmailButton({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [email]);

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={copy}
      className={cn(className)}
      aria-label={copied ? "Email address copied" : `Copy ${email}`}
    >
      {copied ? "Copied" : "Copy email"}
    </Button>
  );
}
