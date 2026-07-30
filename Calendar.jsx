import React, { useMemo } from "react";
import Sidebar from "../components/Sidebar";

const Calendar = () => {
  const today = useMemo(() => new Date(), []);

  const { year, month, days, firstDayIndex } = useMemo(() => {
    const y = today.getFullYear();
    const m = today.getMonth();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const firstDay = new Date(y, m, 1).getDay();
    return {
      year: y,
      month: m,
      days: Array.from({ length: daysInMonth }, (_, i) => i + 1),
      firstDayIndex: firstDay,
    };
  }, [today]);

  const monthName = today.toLocaleString("default", { month: "long" });

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <h1>Calendar</h1>
        <p className="page-subtitle">
          {monthName} {year}
        </p>

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="calendar-weekday">
              {d}
            </div>
          ))}

          {Array.from({ length: firstDayIndex }).map((_, i) => (
            <div key={`blank-${i}`} className="calendar-cell calendar-cell-empty" />
          ))}

          {days.map((day) => {
            const isToday = day === today.getDate();
            return (
              <div
                key={day}
                className={"calendar-cell" + (isToday ? " calendar-cell-today" : "")}
              >
                {day}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Calendar;
