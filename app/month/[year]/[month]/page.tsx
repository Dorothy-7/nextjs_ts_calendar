import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";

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

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl">
        {year}年{month}月
      </h1>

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
            {format(day, "d")}
          </div>
        ))}
      </div>
    </div>
  );
}
