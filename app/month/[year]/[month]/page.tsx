type Props = {
  params: Promise<{ year: string; month: string }>;
};

export default async function MonthPage({ params }: Props) {
  const { year, month } = await params;

  return (
    <h1>
      {year}年{month}月
    </h1>
  );
}
