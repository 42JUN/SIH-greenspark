import { NavLink } from 'react-router-dom';
import { Sun, Zap, BatteryCharging, Home, Network } from 'lucide-react';

const Sidebar = () => {
  const navLinkClasses = ({ isActive }) =>
    `flex items-center px-4 py-2 rounded-md transition-colors ${
      isActive
        ? 'bg-cyan-600/30 text-slate-100'
        : 'text-slate-300 hover:bg-slate-700'
    }`;

  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="flex items-center justify-center h-20 border-b border-slate-700">
        <Sun className="h-8 w-8 text-yellow-400" />
        <h1 className="text-2xl font-bold text-white ml-2">Heliospark</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        <NavLink
          to="/dashboard/generation"
          className={navLinkClasses}
        >
          <Zap className="h-5 w-5" />
          <span className="ml-3">Generation</span>
        </NavLink>
        <NavLink
          to="/dashboard/storage"
          className={navLinkClasses}
        >
          <BatteryCharging className="h-5 w-5" />
          <span className="ml-3">Storage</span>
        </NavLink>
        <NavLink
          to="/dashboard/consumption"
          className={navLinkClasses}
        >
          <Home className="h-5 w-5" />
          <span className="ml-3">Consumption</span>
        </NavLink>
        <NavLink
          to="/dashboard/grid"
          className={navLinkClasses}
        >
          <Network className="h-5 w-5" />
          <span className="ml-3">Grid</span>
        </NavLink>
      </nav>
      <div className="p-4 border-t border-slate-700">
        <p className="text-xs text-slate-500">© 2024 Heliospark Inc.</p>
      </div>
    </div>
  );
};

export default Sidebar;