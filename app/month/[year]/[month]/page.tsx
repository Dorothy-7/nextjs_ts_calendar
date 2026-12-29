import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import Link from "next/link";
import DayCell from "@/app/components/DayCell";
import { getTodayString } from "@/app/lib/today";
export const dynamic = "force-dynamic";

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
  const today = getTodayString();
  const todayDate = parseISO(today);
  const weekTarget = isSameMonth(todayDate, firstDay) ? todayDate : firstDay;

  return (
    <div className="p-4">
      <div className="mb-4 flex items-center gap-4">
        <Link
          href={`/month/${format(prevMonth, "yyyy/M")}`}
          className="text-pink-600 rounded border px-3 py-1"
        >
          ＜
        </Link>
        <h1 className="text-2xl">
          {year}年{month}月
        </h1>

        <Link
          href={`/month/${format(nextMonth, "yyyy/M")}`}
          className="text-pink-600 rounded border px-3 py-1"
        >
          ＞
        </Link>

        <div className="ml-auto flex gap-2">
          <span className="rounded border bg-pink-500 px-3 py-1 text-white">
            月
          </span>
          <Link
            href={`/week/${format(weekTarget, "yyyy/M/d")}`}
            className="rounded border px-3 py-1 text-pink-600"
          >
            週
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-7">
        {weekdays.map((weekday) => (
          <div key={weekday} className="border p-1 text-center text-sm">
            {weekday}
          </div>
        ))}
        {days.map((day) => (
          <DayCell
            key={day.toISOString()}
            date={format(day, "yyyy-MM-dd")}
            isToday={format(day, "yyyy-MM-dd") === today}
            isOtherMonth={!isSameMonth(day, firstDay)}
            view="month"
          />
        ))}
      </div>
    </div>
  );
}
