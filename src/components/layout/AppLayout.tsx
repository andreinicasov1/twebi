import { Outlet } from "react-router-dom";
import Header from "./Header";
import SideMenu from "./SideMenu";
import Footer from "./Footer";
import { ToastProvider } from "../ui/Toast";
import { ProblemsProvider } from "../../state/problemsStore";

export default function AppLayout() {
  return (
    <ToastProvider>
      <ProblemsProvider>
        <div className="appShell">
          <Header />
          <div className="appBody">
            <SideMenu />
            <main className="content">
              <Outlet />
            </main>
          </div>
          <Footer />
        </div>
      </ProblemsProvider>
    </ToastProvider>
  );
}
