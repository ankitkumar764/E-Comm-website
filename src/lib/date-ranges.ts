export function getDateRanges(now = new Date()) {
  const startToday = new Date(now); startToday.setHours(0, 0, 0, 0);
  const startYesterday = new Date(startToday); startYesterday.setDate(startYesterday.getDate() - 1);
  const day = (now.getDay() + 6) % 7;
  const startWeek = new Date(startToday); startWeek.setDate(startWeek.getDate() - day);
  const startLastWeek = new Date(startWeek); startLastWeek.setDate(startLastWeek.getDate() - 7);
  return { startToday, startYesterday, startWeek, startLastWeek, endThisWeek: now };
}
