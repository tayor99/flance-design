import React from "react";
import { Icon } from "./Icon";

export type ToastIntent = "success" | "error";

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  intent?: ToastIntent;
  heading?: string;
  text: string;
  onClose?: () => void;
}

export const Toast = ({
  className = "",
  intent = "success",
  heading,
  text,
  onClose,
  ...props
}: ToastProps) => {
  const isSuccess = intent === "success";

  return (
    <div
      className={`flex flex-col gap-1 items-start pl-4 pr-6 py-4 relative rounded-lg w-full max-w-[327px] shrink-0 ${
        isSuccess ? "bg-brg-green-50" : "bg-brg-red-50"
      } ${className}`}
      {...props}
    >
      <div className="flex gap-2 items-center w-full">
        {/* SVG approximations for success/error since local asset isn't perfectly mapped */}
        <div
          className={`shrink-0 flex items-center justify-center w-6 h-6 rounded-full ${
            isSuccess ? "text-brg-green-800" : "text-brg-red-800"
          }`}
        >
          <Icon
            name={isSuccess ? "faCircleCheck" : "faCircleExclamation"}
            className="w-6 h-6"
          />
        </div>

        <p
          className={`leading-normal text-brg-black-800 ${
            !heading
              ? "font-normal text-sm whitespace-pre-wrap flex-1"
              : "font-medium text-base shrink-0"
          }`}
        >
          {!heading ? text : heading}
        </p>
      </div>

      {heading && (
        <p className="font-normal leading-normal text-sm text-brg-black-800 whitespace-pre-wrap w-[min-content] min-w-full">
          {text}
        </p>
      )}

      {onClose && (
        <button
          onClick={onClose}
          className={`absolute flex items-center justify-center w-4 h-4 rounded-full bg-white bg-opacity-50 hover:bg-opacity-100 transition-colors right-4 ${
            !heading ? "top-5" : "top-3"
          }`}
          aria-label="Close"
        >
          <Icon name="faXmark" className="w-[8px] h-[8px] text-brg-black-800" />
        </button>
      )}
    </div>
  );
};
