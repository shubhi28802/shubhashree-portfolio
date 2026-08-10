"use client";

import { motion } from "framer-motion";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useId } from "react";

import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/cn";
import { transition } from "@/lib/motion";
import { themePreferences, type ThemePreference } from "@/lib/theme";

const options: Record<
  ThemePreference,
  { icon: LucideIcon; label: string; description: string }
> = {
  dark: { icon: Moon, label: "Dark", description: "Dark theme" },
  light: { icon: Sun, label: "Light", description: "Light theme" },
  system: { icon: Monitor, label: "System", description: "Match system theme" },
};

/**
 * Three-state theme control.
 *
 * `compact` is for the desktop rail (pointer). Mobile / labelled keeps ≥44px.
 */
export function ThemeToggle({
  variant = "icon",
  size = "default",
  className,
}: {
  variant?: "icon" | "labelled";
  size?: "default" | "compact";
  className?: string;
}) {
  const { preference, setTheme } = useTheme();
  const instanceId = useId();
  const compact = size === "compact" && variant === "icon";

  return (
    <div
      role="group"
      aria-label="Theme"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-sm border border-border bg-surface p-0.5",
        className
      )}
    >
      {themePreferences.map((option) => {
        const { icon: Icon, label, description } = options[option];
        const isActive = preference === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => setTheme(option)}
            aria-pressed={isActive}
            aria-label={description}
            title={description}
            className={cn(
              "relative flex items-center justify-center rounded-xs",
              "[transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
              compact ? "h-8 w-8" : "h-11",
              !compact && (variant === "labelled" ? "flex-1 gap-2 px-3" : "w-11"),
              isActive
                ? "text-accent"
                : "text-foreground-muted hover:text-foreground"
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={`${instanceId}-theme-active`}
                transition={transition.fast}
                className="absolute inset-0 rounded-xs bg-surface-elevated"
              />
            ) : null}
            <Icon
              aria-hidden
              className={cn("relative", compact ? "size-3.5" : "size-4")}
              strokeWidth={1.75}
            />
            {variant === "labelled" ? (
              <span aria-hidden className="relative text-body-sm">
                {label}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
