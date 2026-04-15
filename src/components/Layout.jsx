import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base ${
      isActive ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center">
              <span className="text-lg sm:text-xl font-bold text-emerald-700">SmartPark EPMS</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <NavLink to="/employees" className={navLinkClass}>Employee</NavLink>
              <NavLink to="/departments" className={navLinkClass}>Department</NavLink>
              <NavLink to="/salaries" className={navLinkClass}>Salary</NavLink>
              <NavLink to="/reports" className={navLinkClass}>Reports</NavLink>
              <span className="text-slate-500 text-sm px-2">{user?.username}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
}
