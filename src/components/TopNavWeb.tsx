import { Icon } from "./Icon";
import BtnGradient from "./BtnGradient";

export interface TopNavWebProps {
  title?: string;
  userName?: string;
  userInitials?: string;
  notificationsCount?: number;
}

export default function TopNavWeb({
  title = "Dashboard",
  userName = "i-Fitness",
  userInitials = "IF",
  notificationsCount = 6,
}: TopNavWebProps) {
  return (
    <div className="w-full h-[72px] bg-brg-black-20 border-b border-brg-black-100 flex items-center justify-between px-8 shrink-0">
      {/* Left side: Page Title */}
      <h1 className="text-body-lg font-semibold text-brg-black-800">{title}</h1>

      {/* Right side: Actions & Profile */}
      <div className="flex items-center gap-6">
        {/* Notifications Button */}
        <BtnGradient
          text={`What's new? (${notificationsCount})`}
          iconName="bullhorn"
          variant="pink"
          size="Mid"
        />

        {/* Separator */}
        <div className="w-px h-8 bg-brg-black-100" />

        {/* Profile Dropdown */}
        <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-brg-purple-25 flex items-center justify-center font-medium text-brg-black-800 text-body-md border border-brg-black-50">
            {userInitials}
          </div>
          {/* User Name & Chevron */}
          <div className="flex items-center gap-2">
            <span className="text-body-sm font-medium text-brg-black-800">
              {userName}
            </span>
            <Icon name="chevron-down" className="w-3 h-3 text-brg-black-500" />
          </div>
        </button>
      </div>
    </div>
  );
}
