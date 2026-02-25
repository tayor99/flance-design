import { Icon } from "./Icon";

export interface ActivityItemProps {
  title?: string;
  subtitle?: string;
  dateStr?: string;
  statusText?: string;
  statusTheme?: "success" | "warning" | "error" | "default";
  amount?: string;
  iconName?: string;
  className?: string;
}

export default function ActivityItem({
  title = "Client plan purchase",
  subtitle = "Quarterly",
  dateStr = "20hrs ago",
  statusText = "Success",
  statusTheme = "success",
  amount = "₦20,800.00",
  iconName = "shopping-bag",
  className = "",
}: ActivityItemProps) {
  const statusStyles = {
    success: "bg-brg-green-50 border-brg-green-800 text-brg-green-800",
    warning: "bg-brg-yellow-50 border-brg-yellow-800 text-brg-yellow-800",
    error: "bg-brg-red-50 border-brg-red-800 text-brg-red-800",
    default: "bg-brg-black-50 border-brg-black-500 text-brg-black-500",
  };

  return (
    <div
      className={`relative w-full min-w-[300px] h-[72px] bg-brg-black-20 hover:bg-white transition-colors border-b border-brg-black-50 flex items-center px-4 ${className}`}
    >
      {/* Left Icon Area */}
      <div className="w-10 h-10 rounded-md bg-brg-black-800 text-white flex flex-col items-center justify-center shrink-0 mr-4">
        <Icon name={iconName} className="w-5 h-5 font-solid" />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 shrink-0 justify-center h-full">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="font-sans font-medium text-body-sm text-brg-black-800">
            {title}
          </span>
          {subtitle && (
            <>
              <span className="font-sans font-medium text-body-sm text-brg-black-300">
                -
              </span>
              <span className="font-sans font-medium text-body-sm text-brg-black-600">
                {subtitle}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-sans font-medium text-body-sm text-brg-black-500">
            {dateStr}
          </span>
          <div className="w-1 h-1 rounded-full bg-brg-black-200" />

          <div
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-solid ${statusStyles[statusTheme]}`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-current opacity-80" />
            <span className="font-sans font-medium text-[12px] leading-[1.5] uppercase">
              {statusText}
            </span>
          </div>
        </div>
      </div>

      {/* Right Value Area */}
      <div className="font-sans font-medium text-body-md text-brg-black-800 ml-4 mr-8 whitespace-nowrap">
        {amount}
      </div>

      {/* Ellipsis Menu Button */}
      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded shrink-0 flex items-center justify-center text-brg-black-500 hover:text-brg-black-800 hover:bg-brg-black-100 transition-colors">
        <Icon name="ellipsis-v" className="w-[4px] h-[16px] font-solid" />
      </button>
    </div>
  );
}
