import React, { useState } from "react";
import MonthView from "./MonthView";
import WeekView from "./WeekView";
import DayView from "./DayView";
import "./styles.css";
function Calendar() {
  const [view, setView] = useState("month");//view is state variable- it stores current value  setview updates  to that selected view

  return (
    <div style={{ padding: "20px" }}>
      <h2>Calendar</h2>

      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setView("month")}>Month</button> 
        <button onClick={() => setView("week")}>Week</button>
        <button onClick={() => setView("day")}>Day</button>
      </div>

      {view === "month" && <MonthView />}
      {view === "week" && <WeekView />}
      {view === "day" && <DayView />}
    </div>
  );
}

export default Calendar;