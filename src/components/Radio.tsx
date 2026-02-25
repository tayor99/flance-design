import type { InputHTMLAttributes } from "react";

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  error?: boolean;
}

export const Radio = ({
  className = "",
  checked,
  disabled,
  label,
  error,
  ...props
}: RadioProps) => {
  return (
    <label
      className={`relative flex items-center gap-2 ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <div className="relative flex items-center justify-center shrink-0">
        <input
          type="radio"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          {...props}
        />
        <div
          className={`flex h-[20px] w-[20px] items-center justify-center rounded-full border ${
            error ? "border-status-error" : "border-[#9ea2a6]"
          } bg-transparent transition-colors peer-checked:border-brg-black-800 peer-focus-visible:ring-2 peer-focus-visible:ring-brg-purple-700 peer-focus-visible:ring-offset-2`}
        >
          {/* Inner circle of the radio */}
          <div className="h-[10px] w-[10px] rounded-full bg-brg-black-800 opacity-0 transition-opacity peer-checked:opacity-100" />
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
