import React, { useState } from "react";
import { addMonths, subMonths } from "date-fns";
import CalendarHeader from "./CalendarHeader.jsx";
import Days from "./Days.jsx";
import Cells from "./Cells.jsx";
import EventModal from "./EventModal.jsx";
import { AnimatePresence, motion } from "framer-motion";
import ListView from "./ListView.jsx";

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [view, setView] = useState("grid"); // 'grid' or 'list'
  const [search, setSearch] = useState("");

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const goToToday = () => setCurrentMonth(new Date());

  const onDateClick = (day) => {
    setSelectedDate(day);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <CalendarHeader
        currentMonth={currentMonth}
        prevMonth={prevMonth}
        nextMonth={nextMonth}
        view={view}
        setView={setView}
        search={search}
        setSearch={setSearch}
        goToToday={goToToday}
      />
      {/* Set a fixed height to prevent layout shifts during view transitions */}
      <div className="relative h-[550px]">
        <AnimatePresence mode="wait">
          {view === "grid" ? (
            <motion.div
              key="grid"
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute w-full top-0 left-0"
            >
              <div className="p-1 sm:p-4">
                <Days />
                <Cells currentMonth={currentMonth} onDateClick={onDateClick} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute w-full top-0 left-0"
            >
              <ListView
                currentMonth={currentMonth}
                onDateClick={onDateClick}
                search={search}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {isModalOpen && <EventModal date={selectedDate} onClose={closeModal} />}
      </AnimatePresence>
    </div>
  );
};

export default Calendar;
