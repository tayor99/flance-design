import { Icon } from "./Icon";

export interface StatCardProps {
  title?: string;
  value?: string | number;
  iconName?: string;
  theme?: "red" | "brand" | "green";
  className?: string;
}

export default function StatCard({
  title = "Expired Passes",
  value = "8934",
  iconName = "ticket-alt",
  theme = "red",
  className = "",
}: StatCardProps) {
  // Theme color mapping for the icon container
  const themeStyles = {
    red: {
      bgMask: "bg-brg-red-400 opacity-50",
      iconColor: "text-brg-red-600",
    },
    brand: {
      bgMask: "bg-brg-black-200 opacity-50",
      iconColor: "text-brg-black-800",
    },
    green: {
      bgMask: "bg-brg-green-200 opacity-50",
      iconColor: "text-brg-green-800",
    },
  };

  const selectedTheme = themeStyles[theme];

  return (
    <div
      className={`h-[90px] w-[356px] relative bg-white rounded-lg shadow-sm border border-brg-black-50 overflow-hidden ${className}`}
    >
      {/* Background Graphic Element - decorative shape */}
      <div className="absolute right-[-15px] top-[15px] w-[70px] h-[70px] -rotate-12 flex items-center justify-center">
        <div
          className={`absolute w-[70px] h-[50px] rounded-md ${selectedTheme.bgMask} -rotate-45`}
        />
        {/* Render a large icon layered over the background */}
        <Icon
          name={iconName}
          className={`w-8 h-8 opacity-50 font-black z-10 ${selectedTheme.iconColor} -rotate-[30deg]`}
        />
      </div>

      {/* Content Area */}
      <div className="absolute left-6 top-3 flex flex-col justify-start z-10">
        <p className="font-sans font-medium text-body-sm text-brg-black-500 uppercase tracking-wider mb-0.5">
          {title}
        </p>
        <p className="font-sans font-semibold text-heading-sm text-brg-black-800 leading-tight">
          {value}
        </p>
      </div>
    </div>
  );
}
