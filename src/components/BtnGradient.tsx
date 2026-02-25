import React from "react";
import { Icon } from "./Icon";

export interface BtnGradientProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "Large" | "Mid" | "Small";
  iconName?: string;
  text: string;
  variant?: "purple" | "pink";
}

export default function BtnGradient({
  size = "Mid",
  iconName,
  text,
  variant = "pink",
  className = "",
  ...props
}: BtnGradientProps) {
  const borderColor =
    variant === "pink" ? "border-[#e0186b]" : "border-brg-purple-700";

  return (
    <button
      className={`
        bg-brg-purple-25 border border-solid ${borderColor}
        flex items-center justify-center gap-2 rounded-[100px]
        transition-colors hover:bg-brg-purple-50 hover-opacity-90
        px-4 py-2
        ${className}
      `}
      {...props}
    >
      {iconName && (
        <span className="text-brg-black-600 flex items-center justify-center">
          <Icon name={iconName} className="w-4 h-4" />
        </span>
      )}
      <span className="text-brg-black-600 text-body-md font-medium">
        {text}
      </span>
    </button>
  );
}
