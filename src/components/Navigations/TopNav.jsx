import React, { Activity, useState } from 'react';
import { useUserContext } from '../../context/UserContext';
import { useThemeContext } from '../../context/ThemeCountext';

const TopNav = () => {
  const [toggleMenu, setToggleMenu] = useState(false)
  const { isDarkMode, setIsDarkMode } = useThemeContext()
  const { logout } = useUserContext()

  return (
    <header className="bg-gray-800 dark:bg-gray-900 shadow-sm py-4 px-6 transition-colors duration-200">
    <div className="container mx-auto flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
          <span className="text-white font-bold">Q</span>
        </div>
        <h1 className="text-xl font-bold text-gray-300 dark:text-gray-200">Quizzy</h1>
      </div>
      <div className="flex items-center space-x-4">
        {/* Theme Toggle Button */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded-lg bg-gray-700 dark:bg-gray-600 hover:bg-gray-600 dark:hover:bg-gray-500 transition-colors duration-200"
          aria-label="Toggle theme"
        >
          {!isDarkMode ? 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            : 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            }
        </button>

        {/* User Menu */}
        <div className="relative">
          <button  
            onClick={() => setToggleMenu(!toggleMenu)}
            className="cursor-pointer w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center hover:bg-gray-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>

          <Activity mode={toggleMenu ? "visible" : "hidden"}>
            <div className="absolute cursor-pointer right-0 mt-2 w-48 bg-gray-700 dark:bg-gray-800 rounded-md shadow-lg py-1 z-10">
              <div 
                id='topNavLogout' 
                onClick={logout}
                className="block px-4 py-2 text-sm text-gray-300 dark:text-gray-200 hover:bg-gray-600 dark:hover:bg-gray-700 hover:text-white transition-colors duration-200"
              >
                Logout
              </div>
            </div>
          </Activity>
        </div>
      </div>
    </div>
  </header>
  )
}

export default TopNav;
