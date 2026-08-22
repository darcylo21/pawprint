import { useState, useEffect, useCallback } from 'react';
import { Calendar as BigCalendar, dayjsLocalizer, Views } from 'react-big-calendar';
import dayjs from 'dayjs';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Link } from 'react-router-dom';
import './Calendar.css';

const localizer = dayjsLocalizer(dayjs);

function Calendar() {
  const [events, setEvents] = useState([]);
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState(Views.MONTH);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/calendar/upcoming`)
    .then((res) => res.json())
    .then((data) => {
      // formatting the data to match the structure expected by react-big-calendar
      const formatted = data.map((log) => {
        const hasTime = Boolean(log.event_time);
        const datePart = dayjs(log.event_date).format('YYYY-MM-DD');

        // if there's a time combine date and time if not use the whole day
        const start = hasTime
          ? dayjs(`${datePart} ${log.event_time}`).toDate()
          : dayjs(datePart).startOf('day').toDate();

        const end = hasTime
          ? dayjs(start).add(1, 'hour').toDate()
          : dayjs(datePart).endOf('day').toDate();

        return {
          id: log.log_id,
          title: log.title,
          start,
          end,
          allDay: !hasTime,
          petName: log.pet_name,
        };
      });
      setEvents(formatted);
    })
    .catch((err) => console.error(err));
  }, []);

  const onNavigate = useCallback((newDate) => setDate(newDate), []);
  const onView = useCallback((newView) => setView(newView), []);

  return (
    <div className="calendar-page">
      <div className="header">
        <h1>Calendar</h1>
        <Link to="/calendar-form" className="add-event-link"> + Add Event</Link>
      </div>

      <BigCalendar
        localizer={localizer}
        events={events}
        date={date}
        view={view}
        onNavigate={onNavigate}
        onView={onView}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 1150 }}
        onSelectEvent={(event) => alert(`${event.title}\nPet: ${event.petName}`)}
      />
    </div>
  );
}

export default Calendar;