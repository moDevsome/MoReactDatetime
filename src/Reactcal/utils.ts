import type { WeekDay } from './models/week-day.model';

export const getMonthGroupedDays = (
  month: number,
  year: number
): Map<number, number[]> => {
  const output: Map<number, number[]> = new Map();

  for (const day of getMonthDays(month, year)) {
    const weekDay = new Date(year, month, day).getDay();
    const currentArray = [...(output.get(weekDay) ?? []), day];
    output.set(weekDay, currentArray);
  }

  return output;
};

export const completeWeek = (
  month: number,
  year: number,
  week: 'FIRST_WEEK' | 'LAST_WEEK',
  initialArray: WeekDay[]
): WeekDay[] => {
  const offset = 7 - initialArray.length;
  if (week === 'FIRST_WEEK') {
    const previousMonthDays =
      month === 0 ? getMonthDays(11, year - 1) : getMonthDays(month - 1, year);
    return [
      ...previousMonthDays
        .slice(0 - offset)
        .map((number) => ({ number: number, isDisabled: true })),
      ...initialArray,
    ];
  } else {
    const nextMonthDays =
      month === 11 ? getMonthDays(0, year + 1) : getMonthDays(month + 1, year);
    return [
      ...initialArray,
      ...nextMonthDays
        .slice(0, offset)
        .map((number) => ({ number: number, isDisabled: true })),
    ];
  }
};

/**
 * Return the days of a given month
 * @param {number} month - A month number from 0 to 11
 * @param {number} year
 * @return {number[]}
 */
export const getMonthDays = (month: number, year: number): number[] => {
  let lastDay: number;

  switch (month) {
    case 0: // January
    case 2: // March
    case 4: // May
    case 6: // July
    case 7: // August
    case 9: // October
    case 11: // December
      lastDay = 31;
      break;

    case 3: // April
    case 5: // June
    case 8: // September
    case 10: // November
      lastDay = 30;
      break;

    case 1: // February
      lastDay = new Date(year, 1, 29).getDate() === 29 ? 29 : 28;
      break;

    default:
      lastDay = 0;
      break;
  }

  const output = [];
  let i = 1;
  while (i <= lastDay) {
    output.push(i);
    i++;
  }

  return output;
};
