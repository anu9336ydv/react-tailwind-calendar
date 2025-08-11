import React, { createContext, useState, useEffect, useContext } from "react";
import { format } from "date-fns";

export const EventContext = createContext();

export const useEvents = () => useContext(EventContext);

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    try {
      const savedEvents = localStorage.getItem("events");
      return savedEvents ? JSON.parse(savedEvents) : {};
    } catch (error) {
      console.error("Could not parse events from localStorage", error);
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  // Add event with color
  const addEvent = (date, event) => {
    const dateKey = format(date, "yyyy-MM-dd");
    setEvents((prevEvents) => {
      const eventsForDate = prevEvents[dateKey] ? [...prevEvents[dateKey]] : [];
      eventsForDate.push({ ...event, id: Date.now() });
      eventsForDate.sort((a, b) => a.time.localeCompare(b.time));
      return { ...prevEvents, [dateKey]: eventsForDate };
    });
  };

  // Edit event (by id)
  const editEvent = (date, eventId, updatedEvent) => {
    const dateKey = format(date, "yyyy-MM-dd");
    setEvents((prevEvents) => {
      const eventsForDate = prevEvents[dateKey].map((e) =>
        e.id === eventId ? { ...e, ...updatedEvent } : e
      );
      return { ...prevEvents, [dateKey]: eventsForDate };
    });
  };

  // Delete event
  const deleteEvent = (date, eventId) => {
    const dateKey = format(date, "yyyy-MM-dd");
    setEvents((prevEvents) => {
      const eventsForDate = prevEvents[dateKey].filter((e) => e.id !== eventId);
      if (eventsForDate.length > 0) {
        return { ...prevEvents, [dateKey]: eventsForDate };
      } else {
        const newEvents = { ...prevEvents };
        delete newEvents[dateKey];
        return newEvents;
      }
    });
  };

  return (
    <EventContext.Provider value={{ events, addEvent, editEvent, deleteEvent }}>
      {children}
    </EventContext.Provider>
  );
};
