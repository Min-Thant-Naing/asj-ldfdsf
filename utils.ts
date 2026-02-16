
import { TimeZone } from './types';

export function convertToLocalTime24(dateStr: string, timeStr: string, zone: TimeZone): string {
  const [month, day, year] = dateStr.split("-").map(Number);
  let [timePart, modifier] = [timeStr.substring(0, timeStr.length - 2), timeStr.substring(timeStr.length - 2).toLowerCase()];
  let [hour, minute] = timePart.split(":").map(Number);
  
  if (modifier === 'pm' && hour !== 12) hour += 12;
  if (modifier === 'am' && hour === 12) hour = 0;

  const utcDate = new Date(Date.UTC(year, month - 1, day, hour, minute));
  
  // Based on user logic: NY offset = -13, MY offset = -12 relative to UTC
  const offsetHours = zone === TimeZone.NY ? -13 : -12;
  const adjustedTime = new Date(utcDate.getTime() + offsetHours * 60 * 60000);

  const adjHour = String(adjustedTime.getHours()).padStart(2, "0");
  const adjMinute = String(adjustedTime.getMinutes()).padStart(2, "0");
  const adjMonth = String(adjustedTime.getMonth() + 1).padStart(2, "0");
  const adjDay = String(adjustedTime.getDate()).padStart(2, "0");
  const adjYear = adjustedTime.getFullYear();

  return `${adjMonth}-${adjDay}-${adjYear} ${adjHour}:${adjMinute}`;
}

export function formatTimeLabel(time24: string, zone: TimeZone): string {
  if (zone === TimeZone.NY) return time24;
  
  let [hour, minute] = time24.split(":").map(Number);
  const period = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${period}`;
}

export function getNYDateString(offset: number = 0): string {
  const now = new Date();
  const nyOffset = -5 * 60; // Standard NY offset
  const nyDate = new Date(now.getTime() + (now.getTimezoneOffset() - nyOffset) * 60000);
  
  if (offset !== 0) {
    nyDate.setDate(nyDate.getDate() + offset);
  }

  const m = String(nyDate.getMonth() + 1).padStart(2, "0");
  const d = String(nyDate.getDate()).padStart(2, "0");
  const y = nyDate.getFullYear();
  return `${m}-${d}-${y}`;
}
