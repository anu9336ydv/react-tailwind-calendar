import React from "react";
import Calendar from "./components/Calendar";
import { ThemeProvider } from "./context/ThemeContext";
import { EventProvider } from "./context/EventContext";

function App() {
  return (
    <ThemeProvider>
      <EventProvider>
        <div className="min-h-screen min-w-full h-screen w-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
          <div className="w-full h-full max-w-7xl flex flex-col flex-grow p-2 sm:p-6">
            <Calendar />
          </div>
        </div>
      </EventProvider>
    </ThemeProvider>
  );
}

export default App;
