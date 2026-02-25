import type { InputHTMLAttributes } from "react";
import { Checkbox } from "./Checkbox";

export interface CheckboxCardProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  title: string;
  subtext?: string;
  // Let the wrapper control the checkbox implicitly if true without passing it down as children
}

export const CheckboxCard = ({
  className = "",
  disabled,
  title,
  subtext,
  ...props
}: CheckboxCardProps) => {
  return (
    <label
      className={`relative flex items-center gap-[16px] px-[24px] py-[16px] rounded-[8px] border transition-colors ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } bg-white border-brg-black-100 hover:border-[#cfd0d2] has-[:checked]:bg-brg-purple-50 has-[:checked]:border-brg-purple-700 ${className}`}
    >
      {/* We pass an empty label to the Checkbox component so it just renders the box itself */}
      <Checkbox disabled={disabled} {...props} />

      <div className="flex flex-col justify-center flex-grow">
        <span className="text-body-sm font-medium text-brg-black-800">
          {title}
        </span>
        {subtext && (
          <span className="text-body-xs font-normal text-brg-black-800 mt-[4px]">
            {subtext}
          </span>
        )}
      </div>
    </label>
  );
};
