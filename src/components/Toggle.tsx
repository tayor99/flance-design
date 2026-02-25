import type { InputHTMLAttributes } from "react";

export interface ToggleProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
}

export const Toggle = ({
  className = "",
  checked,
  disabled,
  label,
  ...props
}: ToggleProps) => {
  return (
    <label
      className={`relative flex items-center gap-2 ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <div className="relative flex items-center justify-center shrink-0">
        <input
          type="checkbox"
          role="switch"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          {...props}
        />
        <div
          className={`flex h-[21px] w-[36px] items-center rounded-full p-[2px] transition-colors peer-checked:bg-brg-black-800 bg-[#9ea2a6] peer-focus-visible:ring-2 peer-focus-visible:ring-brg-purple-700 peer-focus-visible:ring-offset-2`}
        >
          {/* Switch toggle circle - Needs custom transform to slide */}
          <div
            className={`h-[17px] w-[17px] rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-[15px] translate-x-0`}
          />
        </div>
      </div>
      {label && (
        <span
          className={`text-body-md ${
            disabled ? "text-brg-black-500" : "text-brg-black-800"
          }`}
        >
          {label}
        </span>
      )}
    </label>
  );
};
