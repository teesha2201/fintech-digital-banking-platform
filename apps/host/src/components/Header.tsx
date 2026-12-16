
import { headerIcons } from "../constants/icons";
import Button from "./common/Button";

const { Menu, Close, Logout } = headerIcons;

type HeaderProps = {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
};

function Header({ toggleSidebar, isSidebarOpen }: HeaderProps) {
  // Header styles
  const headerClasses = `
    flex min-h-[72px] items-center justify-between
    gap-4 bg-white px-4 py-4 shadow-sm md:px-6
  `;

  // Left section styles
  const headerLeftClasses = `
    flex items-center gap-3
  `;

  // Menu button styles
  const menuButtonClasses = `
    text-2xl text-slate-700 md:hidden
  `;

  // Title styles
  const titleClasses = `
    text-base font-semibold text-slate-800 sm:text-xl
  `;

  // Right section styles
  const headerActionsClasses = `
    flex items-center gap-3
  `;

  // Welcome text styles
  const welcomeTextClasses = `
    hidden text-sm text-slate-600 sm:block
  `;

  return (
    <header className={headerClasses}>
      <div className={headerLeftClasses}>
        <button
          type="button"
          onClick={toggleSidebar}
          className={menuButtonClasses}
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={isSidebarOpen}
        >
          {isSidebarOpen ? <Close /> : <Menu />}
        </button>

        <h2 className={titleClasses}>
          Digital Banking Platform
        </h2>
      </div>

      <div className={headerActionsClasses}>
        <span className={welcomeTextClasses}>
          Welcome
        </span>

        <Button type="button">
          <Logout />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}

export default Header;
