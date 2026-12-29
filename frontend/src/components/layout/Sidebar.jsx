import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, FileText, Mail, Globe, History, Activity, LogOut } from "lucide-react";
import useAuth from "../../hooks/useAuth";

const links = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Text Scan", icon: FileText, path: "/text-scanner" },
  { name: "Email Scan", icon: Mail, path: "/email-scanner" },
  { name: "URL Scan", icon: Globe, path: "/url-scanner" },
  { name: "History", icon: History, path: "/history" },
  { name: "Analytics", icon: Activity, path: "/analytics" },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate("/login", { replace: true }); };
  return <aside className="relative w-64 bg-slate-900 border-r border-slate-800">
    <div className="p-6 border-b border-slate-800"><h1 className="text-2xl font-bold text-cyan-400">PhishGuard AI</h1></div>
    <nav className="p-4 space-y-2">{links.map(({ name, icon: Icon, path }) => <NavLink key={path} to={path} className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:bg-slate-800"}`}><Icon size={20} />{name}</NavLink>)}</nav>
    <div className="absolute bottom-6 left-4 right-4"><button onClick={handleLogout} className="flex items-center gap-3 text-red-400 hover:text-red-300"><LogOut size={18} />Logout</button></div>
  </aside>;
}

