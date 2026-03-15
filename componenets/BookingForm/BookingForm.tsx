"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import css from "./BookingForm.module.css";

const weekDays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (year: number, month: number) => {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
};

const formatDate = (date: Date) => {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const isSameDate = (a: Date | null, b: Date) => {
  if (!a) return false;

  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
};

const BookingForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonthDate, setCurrentMonthDate] = useState(new Date());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const currentYear = currentMonthDate.getFullYear();
  const currentMonth = currentMonthDate.getMonth();

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const startOfToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

const isPastDate = (date: Date) => {
  return date < startOfToday();
};

  const calendarDays = useMemo(() => {
    const days: Array<{ date: Date; currentMonth: boolean }> = [];

    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const daysInPrevMonth = getDaysInMonth(prevMonthYear, prevMonth);

    for (let i = firstDay - 1; i >= 0; i -= 1) {
      days.push({
        date: new Date(prevMonthYear, prevMonth, daysInPrevMonth - i),
        currentMonth: false,
      });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      days.push({
        date: new Date(currentYear, currentMonth, day),
        currentMonth: true,
      });
    }

    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const nextMonthYear = currentMonth === 11 ? currentYear + 1 : currentYear;

    while (days.length < 35) {
      const nextDay = days.length - (firstDay + daysInMonth) + 1;
      days.push({
        date: new Date(nextMonthYear, nextMonth, nextDay),
        currentMonth: false,
      });
    }

    return days;
  }, [currentYear, currentMonth, daysInMonth, firstDay]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current) return;

      if (!wrapperRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handlePrevMonth = () => {
    setCurrentMonthDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setCurrentMonthDate(new Date(date.getFullYear(), date.getMonth(), 1));
    setIsCalendarOpen(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = {
      name,
      email,
      bookingDate: selectedDate ? formatDate(selectedDate) : "",
      comment,
    };

    console.log(formData);

    setName("");
    setEmail("");
    setComment("");
    setSelectedDate(null);
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <div className={css.header}>
        <h2 className={css.title}>Book your car now</h2>
        <p className={css.text}>Stay connected! We are always ready to help you.</p>
      </div>
      <div className={css.inputWrapper}>
           <input
        className={css.input}
        type="text"
        placeholder="Name*"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className={css.input}
        type="email"
        placeholder="Email*"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <div className={css.dateWrapper} ref={wrapperRef}>
        <button
          type="button"
          className={css.dateButton}
          onClick={() => setIsCalendarOpen((prev) => !prev)}
        >
          <span className={selectedDate ? css.dateValue : css.datePlaceholder}>
            {selectedDate ? formatDate(selectedDate) : "Booking date"}
          </span>

          <svg className={css.dateIcon} width="20" height="20" aria-hidden="true">
            <use href="/sprite.svg#icon-calendar" />
          </svg>
        </button>

        {isCalendarOpen && (
          <div className={css.calendar}>
            <div className={css.calendarHeader}>
              <button
                type="button"
                className={css.navButton}
                onClick={handlePrevMonth}
                aria-label="Previous month"
              >
                <svg width="16" height="16" aria-hidden="true">
                  <use href="/sprite.svg#icon-arrow-left" />
                </svg>
              </button>

              <p className={css.monthTitle}>
                {currentMonthDate.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </p>

              <button
                type="button"
                className={css.navButton}
                onClick={handleNextMonth}
                aria-label="Next month"
              >
                <svg width="16" height="16" aria-hidden="true">
                  <use href="/sprite.svg#icon-arrow-right" />
                </svg>
              </button>
            </div>

            <div className={css.weekDays}>
              {weekDays.map((day) => (
                <span key={day} className={css.weekDay}>
                  {day}
                </span>
              ))}
            </div>

            <div className={css.daysGrid}>
              {calendarDays.map(({ date, currentMonth: inCurrentMonth }) => {
                const isSelected = isSameDate(selectedDate, date);
                const isPast = isPastDate(date);

                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    className={`${css.dayButton} ${
                      !inCurrentMonth ? css.dayMuted : ""
                    } ${isSelected ? css.daySelected : ""} ${isPast ? css.dayDisabled : ""}`}
                    onClick={() => handleDateSelect(date)}
                    disabled={isPast}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <textarea
        className={css.textarea}
        placeholder="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={4}
      />
      </div>

      <button type="submit" className={css.submitButton}>
        Send
      </button>
    </form>
  );
};

export default BookingForm;