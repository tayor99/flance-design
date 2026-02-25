import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "Primary" | "Outline" | "Filled";
export type ButtonSize = "Large" | "Mid" | "Small";
export type ButtonColor = "Brand" | "Core I";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: ButtonColor;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "Primary",
  size = "Large",
  color = "Brand",
  leadingIcon,
  trailingIcon,
  className = "",
  disabled,
  children,
  ...props
}) => {
  // Base styles for all buttons
  const baseStyles =
    "font-medium flex items-center justify-center gap-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

  // Size specific styles
  const sizeStyles = {
    Large: "px-8 py-4 text-body-lg",
    Mid: "px-8 py-4 text-body-md",
    Small: "px-8 py-3 text-body-sm",
  }[size];

  // Variant and Color specific styles
  let colorStyles = "";

  if (disabled) {
    if (variant === "Outline") {
      colorStyles =
        "border border-brg-black-500 text-brg-black-500 bg-transparent cursor-not-allowed opacity-100";
    } else {
      colorStyles =
        "bg-brg-black-500 text-brg-white cursor-not-allowed opacity-100";
    }
  } else {
    if (color === "Brand") {
      colorStyles = {
        Primary:
          "bg-brg-black-800 text-brg-white hover:bg-brg-black-700 focus:ring-brg-black-800",
        Outline:
          "border border-brg-black-800 text-brg-black-800 hover:bg-[#f3f3f4] bg-transparent focus:ring-brg-black-800",
        Filled:
          "bg-brg-black-100 text-brg-black-800 hover:bg-brg-black-200 focus:ring-brg-black-200",
      }[variant];
    } else if (color === "Core I") {
      colorStyles = {
        Primary:
          "bg-brg-purple-700 text-brg-white hover:bg-brg-purple-900 focus:ring-brg-purple-700",
        Outline:
          "border border-brg-purple-700 text-brg-purple-700 hover:bg-brg-purple-50 bg-transparent focus:ring-brg-purple-700",
        Filled:
          "bg-brg-purple-50 text-brg-purple-700 hover:bg-brg-purple-100 focus:ring-brg-purple-700",
      }[variant];
    }
  }

  // Determine icon size styling physically
  const iconSizeClass = {
    Large: "w-[18px] h-[18px]",
    Mid: "w-[16px] h-[16px]",
    Small: "w-[14px] h-[14px]",
  }[size];

  return (
    <button
      className={`${baseStyles} ${sizeStyles} ${colorStyles} ${className}`}
      disabled={disabled}
      {...props}
    >
      {leadingIcon && (
        <div
          className={`shrink-0 flex items-center justify-center ${iconSizeClass}`}
        >
          {leadingIcon}
        </div>
      )}
      <span>{children}</span>
      {trailingIcon && (
        <div
          className={`shrink-0 flex items-center justify-center ${iconSizeClass}`}
        >
          {trailingIcon}
        </div>
      )}
    </button>
  );
};
