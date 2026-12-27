"use client";

import { format, parseISO } from "date-fns";
import { useState } from "react";
import { useEvents } from "../EventsProvider";

type Props = {
  date: string;
  onClose: () => void;
};

export default function EventModal({ date, onClose }: Props) {
  const { addEvent } = useEvents();
  const [title, setTitle] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-amber-300">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (title.trim() === "") return;
          addEvent(title.trim(), date);
          onClose();
        }}
        className="w-80 rounded bg-white p-4 text-black"
      >
        <h2 className="mb-1 text-lg">予定を作成</h2>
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
          <button
            type="button"
            onClick={onClose}
            className="rounded border px-3 py-1"
          >
            キャンセル
          </button>
          <button
            type="submit"
            className="rounded bg-blue-600 px-3 py-1 text-white"
          >
            保存
          </button>
        </div>
      </form>
    </div>
  );
}
