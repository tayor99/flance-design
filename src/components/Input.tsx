import React, { type InputHTMLAttributes, type ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: boolean;
  helperText?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  // Specific prop to force floating label if needed (e.g., date inputs or persistent value without native value prop)
  forceFloating?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      label,
      error,
      helperText,
      leadingIcon,
      trailingIcon,
      disabled,
      forceFloating,
      id,
      ...props
    },
    ref,
  ) => {
    // Generate an ID if needed for the label connection
    const inputId = id || `input-${label.replace(/\s+/g, "-").toLowerCase()}`;

    // Calculate states internally for classes
    const isError = error;
    const isDisabled = disabled;

    let baseBorderColor = "border-brg-black-200";
    if (isError) baseBorderColor = "border-status-error";

    let focusBorderColor =
      "focus-within:border-brg-purple-700 focus-within:ring-1 focus-within:ring-brg-purple-700";
    if (isError)
      focusBorderColor =
        "focus-within:border-status-error focus-within:ring-1 focus-within:ring-status-error";

    return (
      <div className={`relative flex flex-col w-full ${className}`}>
        {/* Input Container Wrapper */}
        <div
          className={`relative flex items-center h-[56px] w-full rounded-lg border transition-all ${baseBorderColor} ${
            isDisabled ? "bg-[#f3f3f4] opacity-80" : "bg-white"
          } ${!isDisabled && focusBorderColor}`}
        >
          {leadingIcon && (
            <div
              className={`flex items-center justify-center shrink-0 pl-4 pr-2 ${isDisabled ? "opacity-60" : "text-brg-black-500"}`}
            >
              {leadingIcon}
            </div>
          )}

          {/* Core Input wrapper, needs relative to position the floating label */}
          <div className="relative flex-grow flex flex-col justify-center h-full px-4 overflow-hidden">
            <input
              ref={ref}
              id={inputId}
              disabled={isDisabled}
              placeholder=" " // crucial for the :not(:placeholder-shown) CSS hack
              className={`peer w-full h-full bg-transparent outline-none text-body-md text-brg-black-800 ${
                // If there's a leading icon, we already add padding in the wrapper. But we need vertical padding for the label.
                "pt-[18px]" // Pushes the input text down slightly so the floating label fits above it
              } ${isDisabled ? "cursor-not-allowed text-brg-black-500" : ""}`}
              {...props}
            />

            {/* The Floating Label */}
            <label
              htmlFor={inputId}
              className={`absolute top-1/2 -translate-y-1/2 left-4 text-body-md text-brg-black-400 transition-all pointer-events-none origin-[0]
                ${
                  // Peer Focus transforms the label
                  "peer-focus:top-[12px] peer-focus:text-body-xs peer-focus:text-brg-black-400"
                }
                ${
                  // Value existence transforms the label
                  "peer-not-placeholder-shown:top-[12px] peer-not-placeholder-shown:text-body-xs peer-not-placeholder-shown:text-brg-black-400"
                }
                ${
                  // Manual override control
                  forceFloating
                    ? "top-[12px] text-body-xs text-brg-black-400 -translate-y-0"
                    : ""
                }
                ${
                  leadingIcon && !forceFloating // Adjust label position if there is an icon
                    ? "left-0"
                    : "left-4"
                }
                 ${
                   // If forceFloating is true and leading icon is present, keep label shifted left
                   forceFloating && leadingIcon ? "left-0" : ""
                 }
                 ${
                   // If error state, focused label should probably be a specific tint, but Figma says brg-black-400 is fine mostly for the text. Just standardizing.
                   ""
                 }
                `}
            >
              {label}
            </label>
          </div>

          {trailingIcon && (
            <div
              className={`flex items-center justify-center shrink-0 pr-4 pl-2 ${isDisabled ? "opacity-60" : "text-brg-black-500"}`}
            >
              {trailingIcon}
            </div>
          )}
        </div>

        {/* Error / Helper Text */}
        {(helperText || isError) && (
          <p
            className={`mt-1 ml-4 text-body-sm ${
              isError ? "text-status-error" : "text-brg-black-400"
            }`}
          >
            {helperText || "Error goes here"}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
