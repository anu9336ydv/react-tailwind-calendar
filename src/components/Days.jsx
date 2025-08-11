import React from 'react';
import { format, startOfWeek, addDays } from 'date-fns';

const Days = () => {
  const dateFormat = "EEE";
  const days = [];
  let startDate = startOfWeek(new Date());

  for (let i = 0; i < 7; i++) {
    days.push(
      <div className="text-center font-semibold text-sm text-gray-500 dark:text-gray-400" key={i}>
        {format(addDays(startDate, i), dateFormat)}
      </div>
    );
  }

  return <div className="grid grid-cols-7 py-2">{days}</div>;
};

export default Days;
