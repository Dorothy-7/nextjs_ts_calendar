import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  isToday,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import Link from "next/link";

type Props = {
  params: Promise<{ year: string; month: string }>;
};

export default async function MonthPage({ params }: Props) {
  const { year, month } = await params;

  const firstDay = new Date(Number(year), Number(month) - 1, 1);

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(firstDay)),
    end: endOfWeek(endOfMonth(firstDay)),
  });

  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  const prevMonth = subMonths(firstDay, 1);
  const nextMonth = addMonths(firstDay, 1);
  const weekTarget = isSameMonth(new Date(), firstDay) ? new Date() : firstDay;

  return (
    <div className="p-4">
      <div className="mb-4 flex items-center gap-4">
        <Link
          href={`/month/${format(prevMonth, "yyyy/M")}`}
          className="text-blue-500 rounded border px-3 py-1"
        >
          ＜
        </Link>
        <h1 className="text-2xl">
          {year}年{month}月
        </h1>

        <Link
          href={`/month/${format(nextMonth, "yyyy/M")}`}
          className="text-blue-500 rounded border px-3 py-1"
        >
          ＞
        </Link>

        <div className="ml-auto flex gap-2">
          <span className="rounded border bg-blue-600 px-3 py-1 text-white">
            月
          </span>
          <Link
            href={`/week/${format(weekTarget, "yyyy/M/d")}`}
            className="rounded border px-3 py-1 text-blue-500"
          >
            週
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-7">
        {/* ↓ 追加：曜日の見出し */}
        {weekdays.map((weekday) => (
          <div key={weekday} className="border p-1 text-center text-sm">
            {weekday}
          </div>
        ))}
        {/* ↓ 変更：className を書き換え */}
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className={`h-24 border p-1 ${
              isSameMonth(day, firstDay) ? "" : "text-gray-400"
            }`}
          >
            <span
              className={
                isToday(day)
                  ? "inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white"
                  : ""
              }
            >
              {format(day, "d")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
