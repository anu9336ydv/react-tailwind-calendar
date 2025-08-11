import React from "react";
import { format } from "date-fns";
import { useTheme } from "../context/ThemeContext.jsx";
import {
  FiChevronLeft,
  FiChevronRight,
  FiSun,
  FiMoon,
  FiGrid,
  FiList,
} from "react-icons/fi";

const CalendarHeader = ({
  currentMonth,
  prevMonth,
  nextMonth,
  view,
  setView,
  search,
  setSearch,
  goToToday,
}) => {
  const { theme, toggleTheme } = useTheme();

  const baseButtonStyles =
    "p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200";
  const viewButtonStyles =
    "p-2 rounded-md text-gray-600 dark:text-gray-300 transition-colors duration-200";
  const activeViewStyles = "bg-blue-500 text-white";

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 gap-4">
      <div className="flex items-center gap-2">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <button
          onClick={goToToday}
          className="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-sm font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
        >
          Today
        </button>
      </div>
      <div className="flex-grow w-full sm:w-auto">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search events..."
          className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full max-w-xs mx-auto sm:mx-0"
        />
      </div>
      <div className="flex items-center space-x-1">
        <button
          onClick={prevMonth}
          className={baseButtonStyles}
          aria-label="Previous Month"
        >
          <FiChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextMonth}
          className={baseButtonStyles}
          aria-label="Next Month"
        >
          <FiChevronRight className="w-5 h-5" />
        </button>
        <div className="hidden sm:flex items-center space-x-1 bg-gray-200 dark:bg-gray-700 p-1 rounded-md">
          <button
            onClick={() => setView("grid")}
            className={`${viewButtonStyles} ${
              view === "grid" ? activeViewStyles : ""
            }`}
            aria-label="Grid View"
          >
            <FiGrid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setView("list")}
            className={`${viewButtonStyles} ${
              view === "list" ? activeViewStyles : ""
            }`}
            aria-label="List View"
          >
            <FiList className="w-5 h-5" />
          </button>
        </div>
        <button
          onClick={toggleTheme}
          className={baseButtonStyles}
          aria-label="Toggle Theme"
        >
          {theme === "light" ? (
            <FiMoon className="w-5 h-5" />
          ) : (
            <FiSun className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;
