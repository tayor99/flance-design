import type { InputHTMLAttributes } from "react";

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  error?: boolean;
}

export const Checkbox = ({
  className = "",
  checked,
  disabled,
  label,
  error,
  ...props
}: CheckboxProps) => {
  return (
    <label
      className={`relative flex items-center gap-2 ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <div className="relative flex items-center justify-center shrink-0">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          {...props}
        />
        <div
          className={`flex h-[20px] w-[20px] items-center justify-center rounded-[4px] border ${
            error
              ? "border-status-error" // Not explicitly in Figma specs but assumed for error state if active
              : "border-[#9ea2a6]"
          } bg-transparent transition-colors peer-checked:border-brg-black-800 peer-checked:bg-brg-black-800 peer-focus-visible:ring-2 peer-focus-visible:ring-brg-purple-700 peer-focus-visible:ring-offset-2`}
        >
          {/* Custom SVG Checkmark */}
          <svg
            className="h-[10px] w-[12px] fill-current text-white opacity-0 transition-opacity peer-checked:opacity-100"
            viewBox="0 0 12 10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.6666 1.33333L4.33331 8.66667L0.333313 4.66667"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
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
