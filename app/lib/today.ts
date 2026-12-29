export function getTodayString() {
  return new Intl.DateTimeFormat("ea-CA", {
    timeZone: "Asia/Tokyo",
  }).format(new Date());
}
