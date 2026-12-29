"use client";

import { format, parseISO } from "date-fns";
import { useState } from "react";
import { type CalendarEvent, useEvents } from "../EventsProvider";

type Props = {
  date: string;
  onClose: () => void;
  event?: CalendarEvent;
};

export default function EventModal({ date, onClose, event }: Props) {
  const { addEvent, updateEvent, deleteEvent } = useEvents();
  const [title, setTitle] = useState(event ? event.title : "");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-pink-200/50">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (title.trim() === "") return;
          if (event) {
            updateEvent(event.id, title.trim());
          } else {
            addEvent(title.trim(), date);
          }
          onClose();
        }}
        className="w-80 rounded bg-white p-4 text-black"
      >
        <h2 className="mb-1 text-lg">{event ? "予定を編集" : "予定を作成"}</h2>
        <p className="mb-3 text-sm text-gray-600">
          {format(parseISO(date), "yyyy年M月d日")}
        </p>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タイトル"
          aria-label="タイトル"
          className="mb-4 w-full rounded border px-2 py-1"
        />
        <div className="flex justify-end gap-2">
          {event && (
            <button
              type="button"
              onClick={() => {
                deleteEvent(event.id);
                onClose();
              }}
              className="mr-auto rounded bg-red-600 px-3 py-1 text-white"
            >
              削除
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded border px-3 py-1"
          >
            キャンセル
          </button>
          <button
            type="submit"
            className="rounded bg-pink-500 px-3 py-1 text-white"
          >
            保存
          </button>
        </div>
      </form>
    </div>
  );
}
