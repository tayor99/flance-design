import type { InputHTMLAttributes } from "react";
import { Radio } from "./Radio";

export interface RadioCardProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  title: string;
  subtext?: string;
  name?: string;
}

export const RadioCard = ({
  className = "",
  disabled,
  title,
  subtext,
  name,
  ...props
}: RadioCardProps) => {
  return (
    <label
      className={`relative flex flex-col items-start p-[16px] rounded-[8px] border transition-colors ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } bg-white border-[#cfd0d2] hover:border-[#b4b6b9] has-[:checked]:bg-[#f7f4fa] has-[:checked]:border-brg-purple-700 ${className}`}
    >
      <div className="flex items-center justify-between w-full">
        <span className="text-body-md font-medium text-brg-black-800">
          {title}
        </span>
        <Radio disabled={disabled} name={name} {...props} />
      </div>
      {subtext && (
        <span className="text-body-sm text-brg-black-600 mt-[4px] w-full text-left">
          {subtext}
        </span>
      )}
    </label>
  );
};
