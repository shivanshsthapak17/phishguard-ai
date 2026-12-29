import Sidebar from "../components/layout/Sidebar";
import TopNavbar from "../components/layout/TopNavbar";

export default function DashboardLayout({ children }) {
  return <div className="flex min-h-screen overflow-x-hidden bg-slate-950 text-white"><Sidebar /><div className="flex min-w-0 flex-1 flex-col"><TopNavbar /><main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">{children}</main></div></div>;
}
