import React, { useContext, useState } from "react";
import logo from "../assets/airbnb-logo.svg";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import AuthModal from "./AuthModal";

const Header = ({ query, setQuery, onSearchClick }) => {
  const { user, logOut } = useContext(AuthContext);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [authModal, setAuthModal] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/">
          <img src={logo} alt="Logo" />
        </Link>

        {/* Search Bar for Desktop */}
        <div className="hidden sm:flex items-center bg-white border rounded-full overflow-hidden shadow-sm">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination"
            className="px-4 py-2 w-64 text-sm outline-none"
          />
          <button
            onClick={onSearchClick}
            className="px-4 py-2 bg-rose-600 text-white text-sm"
          >
            Search
          </button>
        </div>

        {/* Auth Menu for Desktop */}
        <div className="relative hidden sm:flex">
          {user ? (
            <>
              <span className="text-sm text-gray-700">{user.email}</span>

              {/* ✅ Add Listing Button */}
              <a
                href="/create"
                className="ml-2 px-3 py-1 bg-rose-600 text-white rounded-md text-sm hover:bg-rose-700"
              >
                Add Listing
              </a>

              <button
                onClick={logOut}
                className="ml-2 px-3 py-1 border rounded-md text-sm hover:bg-gray-100"
              >
                Log out
              </button>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="px-3 py-1 border rounded-md text-sm flex items-center gap-1"
              >
                Account
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {menuOpen && (
                <div className="absolute top-full right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-50">
                  <button
                    onClick={() => {
                      setAuthModal("signin");
                      setMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setAuthModal("signup");
                      setMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Account Menu */}
        <div className="relative sm:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="px-3 py-1 border rounded-md text-sm flex items-center gap-1"
          >
            Account
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute top-full right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-50">
              {user ? (
                <>
                  <span className="block px-4 py-2 text-sm text-gray-700">
                    {user.email}
                  </span>

                  {/* ✅ Add Listing in Mobile Menu */}
                  <a
                    href="/create"
                    className="block w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-gray-100"
                    onClick={() => setMenuOpen(false)}
                  >
                    Add Listing
                  </a>

                  <button
                    onClick={() => {
                      logOut();
                      setMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setAuthModal("signin");
                      setMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setAuthModal("signup");
                      setMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Mobile Search Button */}
        <div className="sm:hidden">
          <button
            onClick={() => setMobileSearch(!mobileSearch)}
            className="p-2.5 ms-2 text-sm font-medium text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
          >
            <svg
              className="w-4 h-4"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {mobileSearch && (
        <div className="sm:hidden p-3 border-t bg-white">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination"
            className="w-full border p-2 rounded-md text-sm"
          />
          <button
            onClick={onSearchClick}
            className="mt-2 w-full border p-2 rounded-md text-sm"
          >
            Search
          </button>
        </div>
      )}

      {/* Auth Modal */}
      {authModal && <AuthModal type={authModal} onClose={() => setAuthModal(null)} />}
    </header>
  );
};

export default Header;
