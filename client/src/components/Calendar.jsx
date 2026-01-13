import { useState } from "react";
import "../styles/Calendar.css";
import PropTypes from "prop-types";
import {
  calendarData,
  calendarData2025,
  calendarData2026,
} from "../data/CalendarContent";

function Calendar(props) {
  const [calendarDays, setCalendarDays] = useState(getDays(props.date));

  const weekDays = ["M", "T", "W", "T", "F", "S", "S"];
  const monthNames = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];

  const currentMonth = props.date.month - 1;
  const currentDay = props.date.day;
  const currentYear = props.date.year;

  var calendarDataYear;
  if (currentYear === 2025) {
    calendarDataYear = calendarData2025;
  } else if (currentYear === 2026) {
    calendarDataYear = calendarData2026;
  }

  function getDays(date) {
    const currentMonth = date.month - 1;
    const currentYear = date.year;

    // Anzahl der Tage im aktuellen Monat berechnen
    const numberOfDays = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Erster Wochentag des Monats (0 = Sonntag, 1 = Montag, ...)
    const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

    // Verschiebung, damit die Woche bei Montag beginnt
    const offset = (firstDayOfWeek + 6) % 7;

    // Leere Felder vor und nach den Tagen des Monats auffüllen
    const totalDays = offset + numberOfDays;
    const weeks = Math.ceil(totalDays / 7);
    const days = Array.from({ length: weeks * 7 }, (_, index) =>
      index < offset || index >= offset + numberOfDays
        ? null
        : index - offset + 1
    );
    return days;
  }

  // Finde, ob für einen bestimmten Tag ein Event existiert
  function getEventIconForDay(day) {
    var event = undefined;
    if (calendarData && calendarData[monthNames[currentMonth]]) {
      event = calendarData[monthNames[currentMonth]].find(
        (event) => event.day == day
      );
    }
    if (calendarDataYear && calendarDataYear[monthNames[currentMonth]]) {
      event = calendarData[monthNames[currentMonth]].find(
        (event) => event.day == day
      );
    }
    return event ? (
      <div className="event-icon">{event.icon}</div>
    ) : (
      <div className="event-icon empty"></div>
    );
  }

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <span>
          {monthNames[currentMonth].toUpperCase()}
          {/*currentDate.getFullYear()*/}
        </span>
      </div>

      {/* Wochentage */}
      <div className="calendar-weekdays">
        {weekDays.map((day, index) => (
          <div key={index} className="weekday-cell">
            {day}
          </div>
        ))}
      </div>

      {/* Kalendergitter */}
      <div className="calendar-grid">
        {calendarDays.map((day, index) => (
          <div
            key={index}
            className={`calendar-cell ${day ? "" : "empty-cell"} ${
              day === currentDay ? "day-highlighted" : ""
            }`}
          >
            {day ? (
              <div className={"day-box"}>
                <span className="day-number">{day}</span>
                {getEventIconForDay(day)}
              </div>
            ) : (
              <div className="day-box empty"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

Calendar.propTypes = {
  date: PropTypes.shape({
    year: PropTypes.number.isRequired,
    month: PropTypes.number.isRequired,
    day: PropTypes.number.isRequired,
  }).isRequired,
};

export default Calendar;
