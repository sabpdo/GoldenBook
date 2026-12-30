/**
 * Encode a date as an unambiguous string, e.g. "December 30th 2026, 10:26:05 am".
 * Native replacement for moment's "MMMM Do YYYY, h:mm:ss a" so the moment
 * library (about 60 KB minified) is not shipped to the browser.
 */
export const formatDate = (date: Date): string => {
  const month = date.toLocaleString("en-US", { month: "long" });
  const day = date.getDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
          ? "rd"
          : "th";
  const hours24 = date.getHours();
  const meridiem = hours24 >= 12 ? "pm" : "am";
  const hours = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${month} ${day}${suffix} ${date.getFullYear()}, ${hours}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${meridiem}`;
};

/**
 *  Encode a date as an unambiguous string
 * @param {Date} date - A date object
 * @returns {string} - formatted date as string (YYYY-MM-DD)
 */
export function formatDateByDay(date: Date): string {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
}
