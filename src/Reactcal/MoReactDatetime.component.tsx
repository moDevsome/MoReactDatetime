import type { JSX } from 'react';
import type { MoReactDatetimeParams } from './models/mo-react-datetime-params.model';
import { completeWeek, getMonthDays } from './utils';
import './style.css';
import type { MoReactDatetimeOnDateSelection } from './models/mo-react-datetime-on-date-selection.model';
import type { WeekDay } from './models/week-day.model';

const dateSelectionHandler = (
  event: React.MouseEvent<HTMLButtonElement>,
  onDateSelection: (params: MoReactDatetimeOnDateSelection) => void,
  fieldName: string,
  currentDate: Date,
  selectedDay: number
): void => {
  const newDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    selectedDay
  );

  onDateSelection({
    event: event,
    fieldName: fieldName,
    newValue: {
      date: newDate,
      timestamp: newDate.getTime(),
    },
  });
};

function MoReactDatetimeHeader({
  customClassNames,
}: MoReactDatetimeParams): JSX.Element {
  // Handle custom class name
  let className = ['mo-react-datetime-header'];
  if (customClassNames?.headerDiv) {
    className =
      typeof customClassNames.headerDiv === 'string'
        ? [...className, customClassNames.headerDiv]
        : [...className, ...customClassNames.headerDiv];
  }

  return <div className={className.join(' ')}>header</div>;
}

function MoReactDatetimeMain({
  fieldName,
  customClassNames,
  value,
  weekFirstDay,
  onDateSelection,
  displayedMonth,
  displayedYear,
}: MoReactDatetimeParams): JSX.Element {
  // Handle value
  let currentDate = new Date();
  const defaultDate = new Date();
  if (value) {
    currentDate = typeof value === 'number' ? new Date(value) : value;
  } else {
    currentDate = new Date(
      defaultDate.getFullYear(),
      defaultDate.getMonth(),
      defaultDate.getDate()
    );
  }

  if (!currentDate) {
    throw Error('undefined current date');
  }

  if (!displayedMonth) {
    displayedMonth = currentDate.getMonth();
  }

  if (!displayedYear) {
    displayedYear = currentDate.getFullYear();
  }

  // Handle custom class name
  let className = ['mo-react-datetime-main'];
  if (customClassNames?.mainDiv) {
    className =
      typeof customClassNames?.mainDiv === 'string'
        ? [...className, customClassNames.mainDiv]
        : [...className, ...customClassNames.mainDiv];
  }

  // Build weeks
  const firstDay =
    weekFirstDay && weekFirstDay > 0 && weekFirstDay < 7 ? weekFirstDay : 0;
  const weeks = new Map<number, WeekDay[]>([
    [0, []],
    [1, []],
    [2, []],
    [3, []],
    [4, []],
    [5, []],
  ]);
  let i = 0;
  for (const day of getMonthDays(
    currentDate.getMonth(),
    currentDate.getFullYear()
  )) {
    const nextWeekDay = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    ).getDay();
    if (nextWeekDay === firstDay) i++;

    const currentArray = weeks.get(i) ?? [];
    weeks.set(i, [...currentArray, { number: day, isDisabled: false }]);
  }

  // Complete the first week if necessary
  const firstWeek = weeks.get(0) ?? [];
  if (firstWeek.length < 7) {
    weeks.set(
      0,
      completeWeek(
        currentDate.getMonth(),
        currentDate.getFullYear(),
        'FIRST_WEEK',
        firstWeek
      )
    );
  }

  // Complete the last week if necessary
  let lastWeekKey = 5;
  let lastWeek = weeks.get(lastWeekKey) ?? [];
  if (lastWeek.length === 0) {
    lastWeekKey = 4;
    lastWeek = weeks.get(lastWeekKey) ?? [];
  }
  if (lastWeek.length < 7) {
    weeks.set(
      lastWeekKey,
      completeWeek(
        currentDate.getMonth(),
        currentDate.getFullYear(),
        'LAST_WEEK',
        lastWeek
      )
    );
  }

  if (currentDate) {
    return (
      <div className={className.join(' ')}>
        {Array.from(weeks).map(([key, week]) => (
          <ul key={key}>
            {week.map((day, index) => (
              <li key={index}>
                <button
                  onClick={(event) =>
                    onDateSelection &&
                    new Date(
                      displayedYear,
                      displayedMonth,
                      day.number
                    ).toLocaleDateString() !== currentDate.toLocaleDateString()
                      ? dateSelectionHandler(
                          event,
                          onDateSelection,
                          fieldName,
                          currentDate,
                          day.number
                        )
                      : undefined
                  }
                  className={
                    new Date(
                      displayedYear,
                      displayedMonth,
                      day.number
                    ).toLocaleDateString() === currentDate.toLocaleDateString()
                      ? 'current'
                      : ''
                  }
                  disabled={day.isDisabled}
                >
                  {day.number}
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
    );
  } else {
    return <div>error: undefined current date</div>;
  }
}

function MoReactDatetimeFooter({
  customClassNames,
}: MoReactDatetimeParams): JSX.Element {
  // Handle custom class name
  let className = ['mo-react-datetime-main'];
  if (customClassNames?.footerDiv) {
    className =
      typeof customClassNames?.footerDiv === 'string'
        ? [...className, customClassNames.footerDiv]
        : [...className, ...customClassNames.footerDiv];
  }

  return <div className={className.join(' ')}>footer</div>;
}

export default function MoReactDatetime({
  fieldName,
  customClassNames,
  value,
  weekFirstDay,
  onDateSelection,
}: MoReactDatetimeParams): JSX.Element {
  // Handle custom class name
  let className = ['mo-react-datetime-wrapper'];
  if (customClassNames?.wrapper) {
    className =
      typeof customClassNames.wrapper === 'string'
        ? [...className, customClassNames.wrapper]
        : [...className, ...customClassNames.wrapper];
  }

  return (
    <div className={className.join(' ')}>
      <MoReactDatetimeHeader
        fieldName={fieldName}
        customClassNames={customClassNames}
      />
      <MoReactDatetimeMain
        fieldName={fieldName}
        customClassNames={customClassNames}
        value={value}
        weekFirstDay={weekFirstDay}
        onDateSelection={onDateSelection}
      />
      <MoReactDatetimeFooter
        fieldName={fieldName}
        customClassNames={customClassNames}
      />
    </div>
  );
}
