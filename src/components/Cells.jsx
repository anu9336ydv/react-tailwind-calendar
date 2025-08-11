import React from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays 
} from 'date-fns';
import { useEvents } from '../context/EventContext.jsx';

const Cells = ({ currentMonth, onDateClick }) => {
  const { events } = useEvents();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  
  // The key change is here: we calculate the start and end of a full 6-week (42 days) display grid
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(addDays(startDate, 41)); // Ensures a 6x7 grid

  const rows = [];
  let days = [];
  let day = startDate;

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      const cloneDay = day;
      const dateKey = format(cloneDay, 'yyyy-MM-dd');
      const dayEvents = events[dateKey] || [];

      const cellClasses = `relative h-24 sm:h-28 p-2 border-b border-r border-gray-200 dark:border-gray-700 flex flex-col cursor-pointer transition-colors duration-200 ${
        !isSameMonth(day, monthStart)
          ? 'text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800/50'
          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
      }`;
      
      const numberClasses = `text-sm font-medium ${
        isSameDay(day, new Date())
          ? 'bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center'
          : 'text-gray-700 dark:text-gray-200'
      }`;

      days.push(
        <div className={cellClasses} key={day.toString()} onClick={() => onDateClick(cloneDay)}>
          <span className={numberClasses}>{format(day, 'd')}</span>
          <div className="flex-grow overflow-hidden mt-1 space-y-1">
            {dayEvents.slice(0, 2).map((event) => (
              <div key={event.id} className="text-xs truncate bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded px-1">
                {event.title}
              </div>
            ))}
            {dayEvents.length > 2 && (
              <div className="text-xs text-gray-500 dark:text-gray-400">
                + {dayEvents.length - 2} more
              </div>
            )}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="grid grid-cols-7" key={day.toString()}>
        {days}
      </div>
    );
    days = [];
  }
  return <div className="border-l border-t border-gray-200 dark:border-gray-700">{rows}</div>;
};

export default Cells;
