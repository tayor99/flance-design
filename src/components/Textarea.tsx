import React, { type TextareaHTMLAttributes } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: boolean;
  helperText?: string;
  // Specific prop to force floating label if needed
  forceFloating?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className = "",
      label,
      error,
      helperText,
      disabled,
      forceFloating,
      id,
      ...props
    },
    ref,
  ) => {
    // Generate an ID if needed for the label connection
    const inputId =
      id || `textarea-${label.replace(/\s+/g, "-").toLowerCase()}`;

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
        {/* Textarea Container Wrapper */}
        <div
          className={`relative flex w-full h-[120px] rounded-lg border transition-all overflow-hidden ${baseBorderColor} ${
            isDisabled ? "bg-[#f3f3f4] opacity-80" : "bg-white"
          } ${!isDisabled && focusBorderColor}`}
        >
          {/* Core Textarea wrapper, needs relative to position the floating label */}
          <div className="relative flex-grow flex flex-col h-full px-4">
            <textarea
              ref={ref}
              id={inputId}
              disabled={isDisabled}
              placeholder=" " // crucial for the :not(:placeholder-shown) CSS hack
              className={`peer w-full h-full bg-transparent outline-none resize-none text-body-md text-brg-black-800 ${
                "pt-[24px]" // Pushes the input text down slightly so the floating label fits above it
              } ${isDisabled ? "cursor-not-allowed text-brg-black-500" : ""}`}
              {...props}
            />

            {/* The Floating Label */}
            <label
              htmlFor={inputId}
              className={`absolute top-4 left-4 text-body-md text-brg-black-400 transition-all pointer-events-none origin-[0]
                ${
                  // Peer Focus transforms the label
                  "peer-focus:top-[8px] peer-focus:text-body-xs peer-focus:text-brg-black-400"
                }
                ${
                  // Value existence transforms the label
                  "peer-not-placeholder-shown:top-[8px] peer-not-placeholder-shown:text-body-xs peer-not-placeholder-shown:text-brg-black-400"
                }
                ${
                  // Manual override control
                  forceFloating
                    ? "top-[8px] text-body-xs text-brg-black-400"
                    : ""
                }
                `}
            >
              {label}
            </label>
          </div>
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

Textarea.displayName = "Textarea";
