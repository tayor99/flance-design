import { Checkbox } from "./Checkbox";
import { Icon } from "./Icon";

export interface DropdownLinkProps {
  label: string;
  state?: "Default" | "onHover" | "Selected";
  isMultiple?: boolean;
}

export default function DropdownLink({
  label,
  state = "Default",
  isMultiple = false,
}: DropdownLinkProps) {
  // Base classes for the container
  const baseClasses =
    "flex gap-2 items-center p-3 rounded-lg w-full transition-colors duration-200 cursor-pointer";

  // State-based dynamic classes
  let stateClasses = "";
  let textClasses = "text-brg-black-700 font-medium text-body-sm";

  if (state === "Selected") {
    stateClasses = "bg-brg-purple-25";
    textClasses = "text-brg-purple-700 font-semibold text-body-sm";
  } else if (state === "onHover") {
    stateClasses = "bg-brg-black-20 hover:bg-brg-black-50";
  } else {
    stateClasses = "bg-brg-white hover:bg-brg-black-20";
  }

  const isChecked = state === "Selected";

  return (
    <div className={`${baseClasses} ${stateClasses}`}>
      {/* If it's a multiple select, render a Checkbox on the left */}
      {isMultiple && (
        <Checkbox
          checked={isChecked}
          onChange={() => {}} // Controlled by parent
        />
      )}

      <p className={`flex-1 ${textClasses} leading-tight truncate`}>{label}</p>

      {/* If it's single select and selected, render a checkmark on the right */}
      {!isMultiple && isChecked && (
        <span className="text-brg-purple-700 mt-0.5">
          <Icon name="check" className="w-4 h-4" />
        </span>
      )}
    </div>
  );
}
