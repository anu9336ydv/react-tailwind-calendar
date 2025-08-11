import React from "react";
import { format, startOfMonth, endOfMonth, addDays } from "date-fns";
import { useEvents } from "../context/EventContext";
import { FiTrash2 } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = {
  "accent-blue": "bg-blue-500",
  "accent-teal": "bg-teal-500",
  "accent-green": "bg-green-500",
  "accent-red": "bg-red-500",
  "accent-yellow": "bg-yellow-400",
};

const ListView = ({ currentMonth, onDateClick, search }) => {
  const { events, deleteEvent } = useEvents();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const days = [];
  let day = monthStart;

  while (day <= monthEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  // Filter days by search
  const searchLower = (search || "").toLowerCase();
  const filteredDays = searchLower
    ? days.filter((date) => {
        const dateKey = format(date, "yyyy-MM-dd");
        const dayEvents = events[dateKey] || [];
        return dayEvents.some((ev) =>
          ev.title.toLowerCase().includes(searchLower)
        );
      })
    : days;

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-[70vh] overflow-y-auto">
      <AnimatePresence>
        {filteredDays.map((date, idx) => {
          const dateKey = format(date, "yyyy-MM-dd");
          const dayEvents = events[dateKey] || [];
          // If searching, filter events for this day
          const shownEvents = searchLower
            ? dayEvents.filter((ev) =>
                ev.title.toLowerCase().includes(searchLower)
              )
            : dayEvents;
          return (
            <motion.div
              key={dateKey}
              className="flex p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer"
              onClick={() => onDateClick(date)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: idx * 0.02 }}
            >
              <div className="flex flex-col items-center justify-start w-16 mr-4">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {format(date, "EEE")}
                </span>
                <span className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                  {format(date, "d")}
                </span>
                {/* Dots for events */}
                <div className="flex gap-1 mt-1">
                  {shownEvents.slice(0, 3).map((event) => (
                    <span
                      key={event.id}
                      className={`w-2 h-2 rounded-full ${
                        COLORS[event.color] || COLORS["accent-blue"]
                      }`}
                      title={event.title}
                    ></span>
                  ))}
                  {shownEvents.length > 3 && (
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                      +{shownEvents.length - 3}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex-grow">
                {shownEvents.length > 0 ? (
                  <div className="space-y-2">
                    <AnimatePresence>
                      {shownEvents.map((event, eidx) => (
                        <motion.div
                          key={event.id}
                          className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-3 rounded-lg"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ delay: eidx * 0.04 }}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-3 h-3 rounded-full ${
                                COLORS[event.color] || COLORS["accent-blue"]
                              }`}
                            ></span>
                            <div>
                              <p className="font-semibold text-gray-800 dark:text-gray-100">
                                {event.title}
                              </p>
                              <p className="text-sm text-blue-500 dark:text-blue-400">
                                {event.time}
                              </p>
                            </div>
                          </div>
                          <button
                            className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 text-gray-500 hover:text-red-500"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteEvent(date, event.id);
                            }}
                          >
                            <FiTrash2 />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="flex items-center h-full">
                    <p className="text-gray-400 dark:text-gray-500">
                      No events scheduled
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default ListView;
