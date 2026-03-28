import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";
import Home from "./Components/Home";
import Login from "./Components/Login";

import AdminDashboard from "./Components/AdminDashboard";
import StudentDashboard from "./Components/StudentDashboard";

import PastEvents from "./Components/PastEvents";
import PresentEvents from "./Components/PresentEvents";
import FutureEvents from "./Components/FutureEvents";
import EventDetails from "./Components/EventDetails";

import Calendar from "./Components/Calendar";
import AddEvent from "./Components/AddEvent";
import EventList from "./Components/EventList";
import StudentAllEvents from "./Components/StudentAllEvents";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout />}>

          {/* Home */}
          <Route index element={<Home />} />

          {/* Login */}
          <Route path="login" element={<Login />} />

          {/* ================= ADMIN ROUTES ================= */}
          <Route path="admin">
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="past" element={<PastEvents />} />
            <Route path="present" element={<PresentEvents />} />
            <Route path="future" element={<FutureEvents />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="add" element={<AddEvent />} />
            <Route path="events" element={<EventList />} />
          </Route>

          {/* ================= STUDENT ROUTES ================= */}
          <Route path="student">
            <Route path="dashboard" element={<StudentDashboard />} />
            
            <Route path="past" element={<PastEvents />} />
            <Route path="present" element={<PresentEvents />} />
            <Route path="future" element={<FutureEvents />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="events"element={<StudentAllEvents/>}/>
          </Route>

          {/* Event Details Route */}
          <Route path="event/:id" element={<EventDetails />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
