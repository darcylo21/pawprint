import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PetForm from './components/PetForm';
import DailyLog from './pages/DailyLog';
import DailyLogForm from './components/DailyLogForm';
import Health from './pages/Health';
import HealthForm from './components/HealthForm';
import Calendar from './pages/Calendar';
import CalendarForm from './components/CalendarForm';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path = "/pet-form" element = {<PetForm />} />
        <Route path = "/pet-form/:id" element = {<PetForm />} />
        <Route path = "/daily-log" element = {<DailyLog />} />
        <Route path = "/daily-log-form" element = {<DailyLogForm />} />
        <Route path = "/daily-log-form/:id" element = {<DailyLogForm />} />
        <Route path = "/health-records" element = {<Health />} />
        <Route path = "/health-form" element = {<HealthForm />} />
        <Route path = "/health-form/:id" element={<HealthForm />} />
        <Route path = "/calendar" element = {<Calendar />} />
        <Route path = "/calendar-form" element = {<CalendarForm />} />
      </Routes>
      <Navbar />
    </BrowserRouter>
  )
}

export default App;