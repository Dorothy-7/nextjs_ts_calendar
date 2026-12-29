import {
  addWeeks,
  eachDayOfInterval,
  endOfWeek,
  format,
  isToday,
  startOfWeek,
  subWeeks,
} from "date-fns";
import Link from "next/link";
import DayCell from "@/app/components/DayCell";

type Props = {
  params: Promise<{ year: string; month: string; day: string }>;
};

export default async function WeekPage({ params }: Props) {
  const { year, month, day } = await params;

  const baseDay = new Date(Number(year), Number(month) - 1, Number(day));

  const days = eachDayOfInterval({
    start: startOfWeek(baseDay),
    end: endOfWeek(baseDay),
  });

  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  const prevWeek = subWeeks(baseDay, 1);
  const nextWeek = addWeeks(baseDay, 1);

  return (
    <div className="p-4">
      <div className="mb-4 flex items-center gap-4">
        <Link
          href={`/week/${format(prevWeek, "yyyy/M/d")}`}
          className="rounded border px-3 py-1 text-blue-500"
        >
          ＜
        </Link>
        <h1 className="text-2xl">{format(baseDay, "yyyy年M月")}</h1>
        <Link
          href={`/week/${format(nextWeek, "yyyy/M/d")}`}
          className="rounded border px-3 py-1 text-blue-500"
        >
          ＞
        </Link>

        <div className="ml-auto flex gap-2">
          <Link
            href={`/month/${format(baseDay, "yyyy/M")}`}
            className="rounded border px-3 py-1 text-blue-500"
          >
            月
          </Link>
          <span className="rounded border bg-blue-600 px-3 py-1 text-white">
            週
          </span>
        </div>
      </div>

      <div className="grid grid-cols-7">
        {days.map((date, index) => (
          <DayCell
            key={date.toISOString()}
            date={format(date, "yyyy-MM-dd")}
            isToday={isToday(date)}
            view="week"
            weekday={weekdays[index]}
          />
        ))}
      </div>
    </div>
  );
}
