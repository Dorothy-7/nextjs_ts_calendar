"use client";

import { format, parseISO } from "date-fns";
import { useState } from "react";
import { type CalendarEvent, useEvents } from "../EventsProvider";
import EventModal from "./EventModal";

type Props = {
  date: string;
  isToday: boolean;
  view: "month" | "week";
  isOtherMonth?: boolean;
  weekday?: string;
};

export default function DayCell({
  date,
  isToday,
  view,
  isOtherMonth = false,
  weekday,
}: Props) {
  const { events } = useEvents();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const dayEvents = events.filter((event) => event.date === date);
  return (
    <div
      className={`relative border p-1 ${view === "month" ? "min-h-24" : "min-h-96"} ${
        isOtherMonth ? "text-gray-400" : ""
      }`}
    >
      <button
        type="button"
        aria-label={`${date} に予定を追加`}
        onClick={() => setIsModalOpen(true)}
        className="absolute inset-0"
      ></button>
      {weekday && <div className="text-center text-sm">{weekday}</div>}

      <div className={view === "week" ? "text-center" : ""}>
        <span
          className={
            isToday
              ? "inline-flex h-7 w-7 items-center justify-center rounded-full bg-pink-500 text-white"
              : ""
          }
        >
          {format(parseISO(date), "d")}
        </span>
      </div>

      <ul className="relative mt-1 space-y-1">
        {dayEvents.map((event) => (
          <li key={event.id}>
            <button
              type="button"
              onClick={() => setEditingEvent(event)}
              className="block w-full truncate rounded bg-orange-100 px-1 text-left text-sm text-orange-900"
            >
              {event.title}
            </button>
          </li>
        ))}
      </ul>
      {isModalOpen && (
        <EventModal date={date} onClose={() => setIsModalOpen(false)} />
      )}
      {editingEvent && (
        <EventModal
          date={date}
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
        />
      )}
    </div>
  );
}
