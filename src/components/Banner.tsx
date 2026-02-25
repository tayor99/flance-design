import React from "react";
import { Icon } from "./Icon";

export interface BannerProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string;
  text: string;
  actionButton?: {
    text: string;
    onClick: () => void;
  };
  onClose?: () => void;
}

export const Banner = ({
  className = "",
  heading,
  text,
  actionButton,
  onClose,
  ...props
}: BannerProps) => {
  return (
    <div
      className={`bg-brg-blue-20 border border-brg-blue-700 border-dashed flex p-4 relative rounded-lg w-full max-w-[520px] ${
        heading
          ? "flex-col gap-2 items-start justify-center"
          : "gap-2 items-baseline"
      } ${className}`}
      {...props}
    >
      <div
        className={`flex gap-2 relative ${
          heading
            ? "flex-col items-start w-full shrink-0"
            : "flex-1 items-center"
        }`}
      >
        {heading ? (
          <>
            <div className="flex gap-2 items-center w-full shrink-0">
              <div className="text-brg-blue-700 shrink-0 flex items-center justify-center">
                {/* SVG Lightbulb approximation since we don't have the exact asset locally in solid format right now - using standard faLightbulb */}
                <Icon name="faLightbulb" className="w-[16px] h-[16px]" />
              </div>
              <p className="flex-1 font-medium leading-normal text-brg-black-800 text-sm">
                {heading}
              </p>
            </div>
            <p className="font-normal leading-normal text-brg-black-800 text-sm w-full">
              {text}
            </p>
          </>
        ) : (
          <>
            <div className="text-brg-blue-700 shrink-0 flex items-center justify-center translate-y-0.5">
              <Icon name="faLightbulb" className="w-[16px] h-[16px]" />
            </div>
            <p className="flex-1 font-normal leading-normal text-brg-black-800 text-sm">
              {text}
            </p>
          </>
        )}
      </div>

      {actionButton && (
        <button
          onClick={actionButton.onClick}
          className="bg-white border border-brg-black-800 flex gap-2 items-center justify-center px-4 py-2 rounded-lg shrink-0 transition-colors hover:bg-brg-black-50"
        >
          <span className="font-medium leading-normal text-brg-black-800 text-sm text-center">
            {actionButton.text}
          </span>
        </button>
      )}

      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-brg-black-400 hover:text-brg-black-600 transition-colors"
          aria-label="Close"
        >
          {/* Fallback using text 'x' if faXmark is missing, but typically standard faXmark exists in solid */}
          <Icon name="faXmark" className="w-[12px] h-[12px]" />
        </button>
      )}
    </div>
  );
};
