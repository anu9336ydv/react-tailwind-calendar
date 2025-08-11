import React, { useState } from "react";
import { format } from "date-fns";
import { useEvents } from "../context/EventContext";
import { FiX, FiTrash2, FiEdit2, FiCheck, FiXCircle } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = [
  { name: "Blue", value: "accent-blue" },
  { name: "Teal", value: "accent-teal" },
  { name: "Green", value: "accent-green" },
  { name: "Red", value: "accent-red" },
  { name: "Yellow", value: "accent-yellow" },
];

const EventModal = ({ date, onClose }) => {
  const { events, addEvent, editEvent, deleteEvent } = useEvents();
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("10:00");
  const [color, setColor] = useState(COLORS[0].value);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editColor, setEditColor] = useState(COLORS[0].value);

  const dateKey = format(date, "yyyy-MM-dd");
  const dayEvents = events[dateKey] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      addEvent(date, { title, time, color });
      setTitle("");
    }
  };

  const startEdit = (event) => {
    setEditingId(event.id);
    setEditTitle(event.title);
    setEditTime(event.time);
    setEditColor(event.color || COLORS[0].value);
  };

  const handleEdit = (e, event) => {
    e.preventDefault();
    if (editTitle.trim()) {
      editEvent(date, event.id, {
        title: editTitle,
        time: editTime,
        color: editColor,
      });
      setEditingId(null);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md"
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.9, y: 40, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 40, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              {format(date, "MMMM d, yyyy")}
            </h3>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <FiX className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4 mb-6">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Event Title"
                className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <div className="flex items-center gap-4">
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-1/3 px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <div className="flex gap-1">
                  {COLORS.map((c) => (
                    <button
                      type="button"
                      key={c.value}
                      className={`w-6 h-6 rounded-full border-2 ${
                        color === c.value
                          ? "border-blue-500"
                          : "border-transparent"
                      } bg-${c.value}`}
                      style={{ backgroundColor: `var(--tw-color-${c.value})` }}
                      onClick={() => setColor(c.value)}
                      aria-label={c.name}
                    />
                  ))}
                </div>
                <button
                  type="submit"
                  className="w-1/3 bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-200"
                >
                  Add Event
                </button>
              </div>
            </form>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {dayEvents.length > 0 ? (
                dayEvents.map((event) => (
                  <motion.div
                    key={event.id}
                    className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-3 rounded-md group"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    layout
                  >
                    {editingId === event.id ? (
                      <form
                        className="flex-grow flex gap-2 items-center"
                        onSubmit={(e) => handleEdit(e, event)}
                      >
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-1/3 px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800"
                          required
                        />
                        <input
                          type="time"
                          value={editTime}
                          onChange={(e) => setEditTime(e.target.value)}
                          className="w-1/4 px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800"
                          required
                        />
                        <div className="flex gap-1">
                          {COLORS.map((c) => (
                            <button
                              type="button"
                              key={c.value}
                              className={`w-5 h-5 rounded-full border-2 ${
                                editColor === c.value
                                  ? "border-blue-500"
                                  : "border-transparent"
                              } bg-${c.value}`}
                              style={{
                                backgroundColor: `var(--tw-color-${c.value})`,
                              }}
                              onClick={() => setEditColor(c.value)}
                              aria-label={c.name}
                            />
                          ))}
                        </div>
                        <button
                          type="submit"
                          className="text-green-600 hover:text-green-800"
                        >
                          <FiCheck />
                        </button>
                        <button
                          type="button"
                          className="text-red-500 hover:text-red-700"
                          onClick={() => setEditingId(null)}
                        >
                          <FiXCircle />
                        </button>
                      </form>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-3 h-3 rounded-full bg-${
                              event.color || COLORS[0].value
                            } mr-2`}
                            style={{
                              backgroundColor: `var(--tw-color-${
                                event.color || COLORS[0].value
                              })`,
                            }}
                          ></span>
                          <div>
                            <p className="font-semibold text-gray-800 dark:text-gray-100">
                              {event.title}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              {event.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(event)}
                            className="p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 text-gray-500 hover:text-blue-500"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            onClick={() => deleteEvent(date, event.id)}
                            className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 text-gray-500 hover:text-red-500"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                ))
              ) : (
                <p className="text-center text-gray-500 dark:text-gray-400 py-4">
                  No events for this day.
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EventModal;
