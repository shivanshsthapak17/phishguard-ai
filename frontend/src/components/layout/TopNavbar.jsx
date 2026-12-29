import { Bell, Search, UserCircle } from "lucide-react";

export default function TopNavbar() {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-8">

      <div className="relative">

        <Search
          className="absolute left-3 top-3 text-slate-400"
          size={18}
        />

        <input
          placeholder="Search..."
          className="bg-slate-800 rounded-lg pl-10 pr-4 py-2 w-80 outline-none border border-slate-700"
        />

      </div>

      <div className="flex items-center gap-6">

        <Bell className="text-slate-400"/>

        <UserCircle
          size={34}
          className="text-cyan-400"
        />

      </div>

    </header>
  );
}