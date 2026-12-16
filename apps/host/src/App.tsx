
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Reports from "./pages/Reports";
import Cards from "./pages/Cards";
import Payments from "./pages/Payments";
import Accounts from "./pages/Accounts";
import Dashboard from "./pages/Dashboard";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // const appLayoutClasses = `
  //   flex min-h-screen w-full bg-slate-100
  // `;

  // const mainContentClasses = `
  //   min-w-0 flex-1
  // `;

  // const pageContentClasses = `
  //   p-4 md:p-6
  // `;
  const appLayoutClasses = `
  flex h-screen w-full overflow-hidden bg-slate-100
`;

const mainContentClasses = `
  flex min-w-0 flex-1 flex-col overflow-hidden
`;

const pageContentClasses = `
  flex-1 overflow-y-auto p-4 md:p-6
`;

  return (
    <BrowserRouter>
      <div className={appLayoutClasses}>
        <Sidebar
          isOpen={isSidebarOpen}
          closeSidebar={closeSidebar}
        />

        <main className={mainContentClasses}>
          <Header
            toggleSidebar={toggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />

          <div className={pageContentClasses}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/accounts" element={<Accounts />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/cards" element={<Cards />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
