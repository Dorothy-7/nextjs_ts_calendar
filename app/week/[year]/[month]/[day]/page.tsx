type Props = {
  params: Promise<{ year: string; month: string; day: string }>;
};

export default async function WeekPage({ params }: Props) {
  const { year, month, day } = await params;

  return (
    <h1>
      {year}年{month}月{day}日の週
    </h1>
  );
}
