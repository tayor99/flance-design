import { Icon } from "./Icon";
import BtnGradient from "./BtnGradient";

export interface NavSideWebProps {
  role?: "Provider" | "Reseller/Business";
  activeLink?: string;
}

interface NavLinkProps {
  iconName: string;
  label: string;
  isActive?: boolean;
}

function NavLink({ iconName, label, isActive }: NavLinkProps) {
  return (
    <button
      className={`
        flex items-center gap-4 px-6 py-3 rounded-lg w-full transition-colors text-left
        ${isActive ? "bg-brg-black-20 text-brg-purple-700 font-semibold" : "bg-transparent text-brg-black-500 font-medium hover:bg-brg-black-20 hover:text-brg-black-800"}
      `}
    >
      <Icon
        name={iconName}
        className={`w-4 h-4 ${isActive ? "text-brg-purple-700" : "text-brg-black-500"}`}
      />
      <span className="text-body-sm leading-tight truncate">{label}</span>
    </button>
  );
}

export default function NavSideWeb({
  role = "Provider",
  activeLink = "Dashboard",
}: NavSideWebProps) {
  const isProvider = role === "Provider";
  const isReseller = role === "Reseller/Business";

  const providerLinks = [
    { label: "Dashboard", icon: "home" },
    { label: "Clients", icon: "users" },
    { label: "Plans", icon: "map" },
    { label: "Classes", icon: "book" },
    { label: "Bookings", icon: "calendar-day" },
  ];

  const resellerLinks = [
    { label: "Dashboard", icon: "home" },
    { label: "People", icon: "user-friends" },
    { label: "Providers", icon: "briefcase" },
    { label: "Transactions", icon: "list" },
    { label: "Settings", icon: "cog" },
  ];

  const links = isProvider ? providerLinks : resellerLinks;

  return (
    <div className="w-[264px] min-h-screen bg-brg-white border-r border-brg-black-100 flex flex-col relative py-6">
      {/* Logotype */}
      <div className="px-6 mb-8 mt-2 flex justify-center">
        {/* Placeholder for actual logotype SVG */}
        <div className="w-[180px] h-[40px] bg-brg-black-50 rounded-md flex items-center justify-center text-brg-black-400 font-semibold italic">
          BARDGE Logo
        </div>
      </div>

      {/* Provider Workspace Selector */}
      {isProvider && (
        <div className="px-6 mb-8">
          <button className="w-full flex items-center justify-between bg-brg-purple-20 px-4 py-3 rounded-lg border border-transparent hover:border-brg-black-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-brg-white border border-brg-black-100 flex items-center justify-center font-semibold text-brg-black-800 text-body-sm">
                RR
              </div>
              <span className="font-semibold text-brg-black-800 text-body-sm truncate">
                Rivieria Resort
              </span>
            </div>
            <Icon name="chevron-down" className="w-3 h-3 text-brg-black-500" />
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 px-4 flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.label}
            label={link.label}
            iconName={link.icon}
            isActive={activeLink === link.label}
          />
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="px-4 mt-8 flex flex-col gap-4">
        {isProvider && (
          <>
            <div className="flex justify-center">
              <BtnGradient
                text="View our partners"
                iconName="briefcase"
                variant="pink"
                size="Small"
                className="w-full shadow-sm"
              />
            </div>

            <div className="bg-brg-black-50 p-4 rounded-[10px] flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-brg-purple-700 text-body-md">
                  Upgrade
                </span>
                <Icon name="crown" className="w-4 h-4 text-brg-purple-700" />
              </div>
              <p className="text-brg-black-600 text-body-sm">
                Unlock for more access
              </p>
              <button className="bg-brg-black-800 text-brg-white rounded-lg py-2 px-4 font-medium text-body-sm hover:bg-brg-black-700 transition-colors mt-2">
                Get more access
              </button>
            </div>
          </>
        )}

        {isReseller && (
          <div className="bg-brg-black-50 p-4 rounded-[10px] flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-brg-purple-700 text-body-md">
                API docs
              </span>
              <Icon name="cubes" className="w-4 h-4 text-brg-purple-700" />
            </div>
            <p className="text-brg-black-600 text-body-sm">
              Build with Bardge easily
            </p>
            <button className="bg-brg-black-800 text-brg-white rounded-lg py-2 px-4 font-medium text-body-sm hover:bg-brg-black-700 transition-colors mt-2">
              Get started
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
