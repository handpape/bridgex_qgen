import React from 'react';
import { useLocation, Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-base-200 flex flex-col font-display">
      {/* Navbar */}
      <div className="navbar bg-base-100 border-b border-base-300 sticky top-0 z-50">
        <div className="flex-1">
          <Link to="/dashboard" className="btn btn-ghost text-xl normal-case gap-2">
             <span className="text-primary">
               <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                  <path d="M39.5 34.1V13.8C39.5 15.7 36.8 17.3 32.7 18.3C30.2 18.9 27.2 19.2 24 19.2C20.7 19.2 17.7 18.9 15.2 18.3C11.1 17.3 8.4 15.7 8.4 13.8V34.1C8.4 35.9 11.1 37.6 15.2 38.6C17.7 39.2 20.7 39.5 24 39.5C27.2 39.5 30.2 39.2 32.7 38.6C36.8 37.6 39.5 35.9 39.5 34.1Z" fill="currentColor"></path>
                  <path clipRule="evenodd" d="M10.4 13.8C10.4 13.9 10.6 14.2 11.3 14.7C12.2 15.3 13.7 15.9 15.6 16.3C18 16.9 20.8 17.2 24 17.2C27.1 17.2 29.9 16.9 32.3 16.3C34.2 15.9 35.7 15.3 36.6 14.7C37.3 14.2 37.5 13.9 37.5 13.8C37.5 13.7 37.4 13.5 37 13.2C36.5 12.8 35.6 12.3 34.3 11.9C31.7 11 28.1 10.4 24 10.4C19.8 10.4 16.2 11 13.6 11.9C12.3 12.3 11.4 12.8 10.9 13.2C10.5 13.5 10.4 13.7 10.4 13.8ZM37.5 18.7C36.3 19.3 34.8 19.8 33.2 20.2C30.5 20.9 27.3 21.2 24 21.2C20.6 21.2 17.4 20.9 14.7 20.2C13.1 19.8 11.6 19.3 10.4 18.7V34.1C10.4 34.1 10.5 34.4 11.3 35C12.2 35.6 13.7 36.2 15.6 36.6C18 37.2 20.8 37.5 24 37.5C27.1 37.5 29.9 37.2 32.3 36.6C34.2 36.2 35.7 35.6 36.6 35C37.4 34.4 37.5 34.1 37.5 34.1V18.7ZM41.5 13.8V34.1C41.5 36.1 40.1 37.5 38.7 38.3C37.3 39.3 35.4 40 33.2 40.5C30.5 41.1 27.3 41.5 24 41.5C20.6 41.5 17.4 41.1 14.7 40.5C12.5 40 10.6 39.3 9.2 38.3C7.8 37.5 6.4 36.1 6.4 34.1L6.4 13.8C6.4 12.2 7.3 11 8.3 10.2C9.4 9.3 10.8 8.6 12.3 8.1C15.4 7 19.5 6.4 24 6.4C28.4 6.4 32.5 7 35.6 8.1C37.1 8.6 38.5 9.3 39.6 10.2C40.6 11 41.5 12.2 41.5 13.8Z" fill="currentColor" fillRule="evenodd"></path>
               </svg>
             </span>
             TestGen
          </Link>
        </div>
        <div className="flex-none gap-2">
          <ul className="menu menu-horizontal px-1 hidden md:flex">
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><a href="#">Profile</a></li>
          </ul>
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar placeholder">
              <div className="bg-neutral text-neutral-content rounded-full w-10">
                <span className="text-xl">U</span>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
};