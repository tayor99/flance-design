import React from "react";
import { Icon } from "./Icon";

export type AlertIntent = "warning" | "error";

export interface AlertAction {
  text: string;
  onClick: () => void;
}

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  intent?: AlertIntent;
  heading?: string;
  text: string;
  actionButton?: AlertAction;
  bottomLinks?: AlertAction[];
}

export const Alert = ({
  className = "",
  intent = "error",
  heading,
  text,
  actionButton,
  bottomLinks,
  ...props
}: AlertProps) => {
  const isError = intent === "error";
  const hasHeading = Boolean(heading);

  return (
    <div
      className={`flex flex-col gap-2 items-start px-6 py-4 relative rounded-lg border border-solid w-full max-w-[546px] transition-colors ${
        isError
          ? "bg-brg-red-50 border-brg-red-700"
          : "bg-brg-yellow-50 border-brg-yellow-900"
      } ${!hasHeading ? "justify-center" : ""} ${className}`}
      {...props}
    >
      <div
        className={`flex items-center w-full relative ${hasHeading ? "gap-2.5" : "gap-2"}`}
      >
        <div
          className={`flex flex-1 min-w-0 ${
            hasHeading ? "flex-col items-start gap-2" : "items-baseline gap-2"
          }`}
        >
          {hasHeading ? (
            <>
              <div className="flex gap-2 items-center w-full shrink-0">
                <div
                  className={`flex items-center justify-center shrink-0 w-4 h-4 ${
                    isError ? "text-brg-red-800" : "text-brg-yellow-900"
                  }`}
                >
                  <Icon
                    name={
                      isError ? "faCircleExclamation" : "faTriangleExclamation"
                    }
                    className="w-[16px] h-[16px]"
                  />
                </div>
                <p className="flex-1 font-medium leading-normal text-brg-black-800 text-base whitespace-pre-wrap">
                  {heading}
                </p>
              </div>
              <p className="font-normal leading-normal text-brg-black-800 text-sm w-full whitespace-pre-wrap">
                {text}
              </p>
            </>
          ) : (
            <>
              <div
                className={`flex items-center justify-center shrink-0 w-4 h-4 translate-y-0.5 ${
                  isError ? "text-brg-red-800" : "text-brg-yellow-900"
                }`}
              >
                <Icon
                  name={
                    isError ? "faCircleExclamation" : "faTriangleExclamation"
                  }
                  className="w-[16px] h-[16px]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center min-w-0 font-normal text-brg-black-800 text-sm">
                <p className="leading-normal whitespace-pre-wrap">{text}</p>
              </div>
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
      </div>

      {bottomLinks && bottomLinks.length > 0 && (
        <div className="flex gap-3 items-center mt-1 shrink-0">
          {bottomLinks.map((link, index) => (
            <button
              key={index}
              onClick={link.onClick}
              className="flex items-center gap-2 group"
            >
              <span className="font-medium leading-normal text-brg-black-800 text-base underline decoration-solid underline-offset-4 group-hover:text-brg-blue-700 transition-colors">
                {link.text}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
