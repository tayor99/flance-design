import React from "react";
import { Icon } from "./Icon";

export type ChipIntent =
  | "neutral"
  | "onTrack"
  | "success"
  | "pending"
  | "danger"
  | "extra";
export type ChipVariant = "status" | "input" | "filter" | "label";

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  intent?: ChipIntent;
  variant?: ChipVariant;
  onRemove?: () => void;
}

const getIntentStyles = (intent: ChipIntent, variant: ChipVariant) => {
  // If input or filter, override intent styling based on Figma spec logic
  if (variant === "filter")
    return "bg-brg-purple-25 border-brg-purple-700 text-brg-black-800";
  if (variant === "input")
    return "bg-white border-brg-black-100 text-brg-black-800";
  if (variant === "label")
    return "bg-brg-pink-25 text-brg-black-600 border-transparent";

  // Standard status colored chips
  switch (intent) {
    case "success":
      return "bg-brg-green-50 border-brg-green-800 text-brg-green-800";
    case "danger":
      return "bg-brg-red-50 border-brg-red-800 text-brg-red-800";
    case "onTrack":
      return "bg-brg-blue-25 border-brg-blue-700 text-brg-blue-700";
    case "pending":
      return "bg-brg-yellow-50 border-brg-yellow-900 text-brg-yellow-900";
    case "extra":
      return "bg-brg-purple-50 border-brg-purple-700 text-brg-purple-700";
    case "neutral":
    default:
      return "bg-brg-black-50 border-brg-black-800 text-brg-black-800";
  }
};

const getStatusDotColor = (intent: ChipIntent) => {
  switch (intent) {
    case "success":
      return "bg-brg-green-800";
    case "danger":
      return "bg-brg-red-800";
    case "onTrack":
      return "bg-brg-blue-700";
    case "pending":
      return "bg-brg-yellow-900";
    case "extra":
      return "bg-brg-purple-700";
    case "neutral":
    default:
      return "bg-brg-black-800";
  }
};

export const Chip = ({
  className = "",
  label,
  intent = "neutral",
  variant = "status",
  onRemove,
  ...props
}: ChipProps) => {
  const styles = getIntentStyles(intent, variant);

  // Is it a variant that just shows a dot?
  const showDot = variant === "status";

  // Is it a variant that can be removed?
  const showRemove =
    (variant === "input" || variant === "filter") && Boolean(onRemove);

  return (
    <div
      className={`inline-flex items-center justify-center px-2 py-1 rounded-full border border-solid gap-1 ${styles} ${className}`}
      {...props}
    >
      {showDot && (
        <div
          className={`shrink-0 w-2 h-2 rounded-full ${getStatusDotColor(intent)}`}
        />
      )}

      <span className="font-medium leading-normal text-sm whitespace-nowrap">
        {label}
      </span>

      {showRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="shrink-0 w-3.5 h-3.5 flex items-center justify-center text-current opacity-70 hover:opacity-100 transition-opacity ml-1"
          aria-label={`Remove ${label}`}
        >
          <Icon name="faXmark" className="w-[10px] h-[10px]" />
        </button>
      )}
    </div>
  );
};
