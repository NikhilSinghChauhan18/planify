"use client";

import { useState, useEffect } from "react";
import Notes from "./Notes";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  addMonths,
  subMonths,
  isToday,
} from "date-fns";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [events, setEvents] = useState<any>({});

  useEffect(() => {
    const saved = localStorage.getItem("planify-notes");
    if (saved) {
      setEvents(JSON.parse(saved));
    }
  }, []);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);

  const days = eachDayOfInterval({
    start: monthStart,
    end: monthEnd,
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handleMouseEnter = (day: Date) => {
    if (isDragging && startDate) {
      setEndDate(day);
    }
  };

  const handleMouseDown = (day: Date) => {
    setIsDragging(true);
    setStartDate(day);
    setEndDate(day);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const isInRange = (day: Date) => {
    if (!startDate || !endDate) return false;
    return (
      day >= (startDate < endDate ? startDate : endDate) &&
      day <= (startDate > endDate ? startDate : endDate)
    );
  };

  return (
  <div className="max-w-6xl w-full mx-auto mt-6 p-5 md:p-6 bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl border border-gray-200">
      
   {/* Header */}
<div className="flex justify-between items-center mb-6">
  
  <div className="flex gap-2">
   <button
  onClick={() => setCurrentDate(subMonths(currentDate, 1))}
  className="px-4 py-2 bg-gray-100 text-black rounded-lg shadow hover:bg-gray-200 transition"
>
  ←
</button>

    <button
      onClick={() => setCurrentDate(new Date())}
      className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
    >
      Today
    </button>
  </div>

  <h2 className="text-xl md:text-2xl font-bold text-gray-800">
    {format(currentDate, "MMMM yyyy")}
  </h2>

  <button
    onClick={() => setCurrentDate(addMonths(currentDate, 1))}
    className="px-4 py-2 bg-gray-100 text-black rounded-lg shadow hover:bg-gray-200 transition"
  >
    →
  </button>

</div>

      {/* Hero + Calendar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Hero Image */}
        <div className="rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe"
            alt="calendar"
            className="w-full h-64 md:h-full object-cover rounded-lg"
          />
        </div>

        {/* Calendar */}
        <div>

          {/* Weekdays */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center font-semibold text-gray-600 text-xs md:text-sm"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => {
              const isStart =
                startDate?.toDateString() === day.toDateString();

              const isEnd =
                endDate?.toDateString() === day.toDateString();

              const today = isToday(day);

              return (
                <div
                  key={day.toString()}
                  onMouseDown={() => handleMouseDown(day)}
                  onMouseEnter={() => handleMouseEnter(day)}
                  onMouseUp={handleMouseUp}
                  className={`relative p-2 md:p-4 text-xs md:text-base text-center cursor-pointer rounded-lg font-semibold transition-all duration-200
                  
                  ${isStart || isEnd ? "bg-blue-500 text-white" : ""}
                  
                  ${isInRange(day) ? "bg-blue-200" : ""}
                  
                  ${
                    today && !isStart && !isEnd
                      ? "border-2 border-blue-500"
                      : ""
                  }
                  
                  ${
                    !isStart && !isEnd && !isInRange(day)
                      ? "bg-gray-200 text-black hover:bg-gray-300"
                      : ""
                  }
                  `}
                >
                  {format(day, "d")}

                  {/* Event Dot */}
                  {events[day.toDateString()] && (
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mx-auto mt-1"></div>
                  )}

                  {/* Tooltip */}
                  {events[day.toDateString()] && (
                    <div className="absolute hidden group-hover:block bg-black text-white text-xs rounded p-1 bottom-full left-1/2 transform -translate-x-1/2">
                      {events[day.toDateString()]}
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Notes */}
      <Notes
        startDate={startDate ? startDate.toDateString() : null}
      />

    </div>
  );
}