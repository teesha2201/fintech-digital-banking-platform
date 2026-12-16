
import { NavLink } from "react-router-dom";
import { sidebarIcons } from "../constants/icons";

type SidebarProps = {
  isOpen: boolean;
  closeSidebar: () => void;
};

const menuItems = [
  { name: "Dashboard", path: "/", icon: sidebarIcons.Dashboard },
  { name: "Accounts", path: "/accounts", icon: sidebarIcons.Accounts },
  { name: "Payments", path: "/payments", icon: sidebarIcons.Payments },
  { name: "Cards", path: "/cards", icon: sidebarIcons.Cards },
  { name: "Reports", path: "/reports", icon: sidebarIcons.Reports },
];

function Sidebar({ isOpen, closeSidebar }: SidebarProps) {
  // Sidebar styles
  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 w-64
    min-h-screen bg-blue-950 p-5 text-white
    transform transition-transform duration-300
    md:sticky md:top-0 md:translate-x-0
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
  `;
  

  // Overlay styles
  const overlayClasses = `
    fixed inset-0 z-40 bg-black/50 md:hidden
  `;

  // Sidebar title styles
  const brandClasses = `
    mb-10 px-2 text-2xl font-bold
  `;

  // Navigation styles
  const navClasses = `
    flex flex-col gap-2
  `;

  // Dynamic navigation styles
  const getNavLinkClasses = (isActive: boolean) => `
    flex items-center gap-3 rounded-lg px-4 py-3
    text-sm font-medium transition-colors
    ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-300 hover:bg-blue-900 hover:text-white"
    }
  `;

  return (
    <>
      {isOpen && (
        <div
          className={overlayClasses}
          onClick={closeSidebar}
        />
      )}

      <aside className={sidebarClasses}>
        <h2 className={brandClasses}>FinTech</h2>

        <nav className={navClasses}>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  getNavLinkClasses(isActive)
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
