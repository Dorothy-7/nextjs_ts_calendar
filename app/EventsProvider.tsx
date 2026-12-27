"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
};

type EventContextValue = {
  events: CalendarEvent[];
  addEvent: (title: string, date: string) => void;
  updateEvent: (id: string, title: string) => void;
  deleteEvent: (id: string) => void;
};

const EventContext = createContext<EventContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const addEvent = (title: string, date: string) => {
    setEvents((prev) => [...prev, { id: Date.now().toString(), title, date }]);
  };

  const updateEvent = (id: string, title: string) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, title } : event)),
    );
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  };
  return (
    <EventContext.Provider
      value={{ events, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEvents must be used within a EventsProvider");
  }
  return context;
}
