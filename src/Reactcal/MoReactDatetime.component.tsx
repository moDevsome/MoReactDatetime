import { useState, type JSX } from 'react';
import type { MoReactDatetimeParams } from './models/mo-react-datetime-params.model';
import { completeWeek, getMonthDays, getTranslations } from './utils';
import type { MoReactDatetimeOnDateSelection } from './models/mo-react-datetime-on-date-selection.model';
import type { WeekDay } from './models/week-day.model';
import './style.css';
import React from 'react';

const getNextMonth = (
  currentMonthIndex: number,
  currentYear: number,
  direction: 'BACKWARD' | 'FORWARD'
): { monthIndex: number; year: number } => {
  let nextMonthIndex = 0;
  let nextYear = 0;
  if (direction === 'BACKWARD') {
    nextMonthIndex = currentMonthIndex === 0 ? 11 : currentMonthIndex - 1;
    nextYear = currentMonthIndex === 0 ? currentYear - 1 : currentYear;
  } else {
    nextMonthIndex = currentMonthIndex === 11 ? 0 : currentMonthIndex + 1;
    nextYear = currentMonthIndex === 11 ? currentYear + 1 : currentYear;
  }

  return {
    monthIndex: nextMonthIndex,
    year: nextYear,
  };
};

const dateSelectionHandler = (
  event: React.MouseEvent<HTMLButtonElement>,
  onDateSelection: (params: MoReactDatetimeOnDateSelection) => void,
  fieldName: string,
  displayedMonth: number,
  displayedYear: number,
  selectedDay: number
): void => {
  const newDate = new Date(displayedYear, displayedMonth, selectedDay);

  onDateSelection({
    event: event,
    fieldName: fieldName,
    newValue: {
      date: newDate,
      timestamp: newDate.getTime(),
    },
  });
};

const monthChangeHandler = (
  currentMonthIndex: number,
  currentYear: number,
  direction: 'BACKWARD' | 'FORWARD',
  onMonthChange?: (
    previous: { monthIndex: number; year: number },
    next: { monthIndex: number; year: number },
    direction: 'BACKWARD' | 'FORWARD'
  ) => void
): void => {
  if (onMonthChange) {
    onMonthChange(
      {
        monthIndex: currentMonthIndex,
        year: currentYear,
      },
      getNextMonth(currentMonthIndex, currentYear, direction),
      direction
    );
  }
};

function MoReactDatetimeHeader({
  customClassNames,
  value,
  minValue,
  maxValue,
  displayedMonth,
  displayedYear,
  lang,
  translations,
  onMonthChange,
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

  if (displayedMonth === undefined) {
    displayedMonth = currentDate.getMonth();
  }

  if (displayedYear === undefined) {
    displayedYear = currentDate.getFullYear();
  }

  // Handle custom class name
  let className = ['mo-react-datetime-header'];
  if (customClassNames?.headerDiv) {
    className =
      typeof customClassNames.headerDiv === 'string'
        ? [...className, customClassNames.headerDiv]
        : [...className, ...customClassNames.headerDiv];
  }

  // Handle min value
  let minDate = new Date(-9999, 31, 12);
  if (minValue) {
    minDate = typeof minValue === 'number' ? new Date(minValue) : minValue;
  }

  // Handle max value
  let maxDate = new Date(9999, 31, 12);
  if (maxValue) {
    maxDate = typeof maxValue === 'number' ? new Date(maxValue) : maxValue;
  }

  // Check if "prev" / "next" controls are available
  const prevMonth = getNextMonth(displayedMonth, displayedYear, 'BACKWARD');
  const nextMonth = getNextMonth(displayedMonth, displayedYear, 'FORWARD');
  const prevMonthLastDay = new Date(
    prevMonth.year,
    prevMonth.monthIndex + 1,
    0
  );
  const nextMonthFirstDay = new Date(nextMonth.year, nextMonth.monthIndex, 1);
  const prevIsDisabled = prevMonthLastDay < minDate;
  const nextIsDisabled = nextMonthFirstDay > maxDate;

  // Handle month display
  const parsedTranslations = getTranslations(lang, translations);

  return (
    <div className={className.join(' ')}>
      <button
        disabled={prevIsDisabled}
        onClick={() =>
          monthChangeHandler(
            displayedMonth,
            displayedYear,
            'BACKWARD',
            onMonthChange
          )
        }
      >
        Prev
      </button>
      {parsedTranslations.months.get(displayedMonth)} {displayedYear}
      <button
        disabled={nextIsDisabled}
        onClick={() =>
          monthChangeHandler(
            displayedMonth,
            displayedYear,
            'FORWARD',
            onMonthChange
          )
        }
      >
        Next
      </button>
    </div>
  );
}

function MoReactDatetimeMain({
  fieldName,
  customClassNames,
  value,
  maxValue,
  minValue,
  displayedMonth,
  displayedYear,
  lang,
  translations,
  weekFirstDay,
  onDateSelection,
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

  if (displayedMonth === undefined) {
    displayedMonth = currentDate.getMonth();
  }

  if (displayedYear === undefined) {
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

  // Handle min value
  let minDate = new Date(-9999, 31, 12);
  if (minValue) {
    minDate = typeof minValue === 'number' ? new Date(minValue) : minValue;
  }

  // Handle max value
  let maxDate = new Date(9999, 31, 12);
  if (maxValue) {
    maxDate = typeof maxValue === 'number' ? new Date(maxValue) : maxValue;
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
  for (const day of getMonthDays(displayedMonth, displayedYear)) {
    const nextWeekDay = new Date(displayedYear, displayedMonth, day).getDay();
    if (nextWeekDay === firstDay) i++;

    const currentArray = weeks.get(i) ?? [];

    // Check if the day is available
    const dayDate = new Date(displayedYear, displayedMonth, day);
    const dayIsDisabled = dayDate < minDate || dayDate > maxDate;

    weeks.set(i, [...currentArray, { number: day, isDisabled: dayIsDisabled }]);
  }

  // Complete the first week if necessary
  const firstWeek = weeks.get(0) ?? [];
  if (firstWeek.length < 7) {
    weeks.set(
      0,
      completeWeek(displayedMonth, displayedYear, 'FIRST_WEEK', firstWeek)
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
      completeWeek(displayedMonth, displayedYear, 'LAST_WEEK', lastWeek)
    );
  }

  // Handle days first letter display
  const parsedTranslations = getTranslations(lang, translations);

  if (currentDate) {
    return (
      <div className={className.join(' ')}>
        <ul>
          {[
            ...Array.from(parsedTranslations.days).slice(weekFirstDay),
            ...Array.from(parsedTranslations.days).slice(0, weekFirstDay),
          ].map((d, i) => (
            <li key={i}>{d[1].substring(0, 2).toLocaleUpperCase()}</li>
          ))}
        </ul>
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
                          displayedMonth,
                          displayedYear,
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
  fieldName,
  customClassNames,
  lang,
  translations,
  timeInputs,
}: MoReactDatetimeParams): JSX.Element {
  // Handle custom class name
  let className = ['mo-react-datetime-footer'];
  if (customClassNames?.footerDiv) {
    className =
      typeof customClassNames?.footerDiv === 'string'
        ? [...className, customClassNames.footerDiv]
        : [...className, ...customClassNames.footerDiv];
  }

  const [focusedInput, updateFocusedInput] = useState<
    'HOUR' | 'MINUTE' | 'SECONDE' | undefined
  >(undefined);

  // Handle input label display
  const parsedTranslations = getTranslations(lang, translations);

  const timeInputsIterable = timeInputs
    ? Object.entries(timeInputs).filter(
        ([key, value]) =>
          ['hour', 'minute', 'seconde'].includes(key) &&
          typeof value === 'boolean' &&
          value === true
      )
    : [];

  return timeInputsIterable.length > 0 ? (
    <div className={className.join(' ')}>
      <div
        className={[
          'mo-react-datetime-footer-top',
          focusedInput
            ? 'mo-react-datetime-footer-top__visible'
            : 'mo-react-datetime-footer-top__hidden',
        ].join(' ')}
      >
        {focusedInput ? parsedTranslations.inputsLabel.get(focusedInput) : ''}
      </div>
      <div className={'mo-react-datetime-footer-inputs'}>
        {timeInputsIterable.map((entry, index) => (
          <React.Fragment key={fieldName + '-' + entry[0] + '-' + index}>
            <input
              name={fieldName + '-' + entry[0]}
              type="text"
              onFocus={() => {
                switch (entry[0]) {
                  case 'hour':
                    updateFocusedInput('HOUR');
                    break;

                  case 'minute':
                    updateFocusedInput('MINUTE');
                    break;

                  case 'seconde':
                    updateFocusedInput('SECONDE');
                    break;

                  default:
                    updateFocusedInput(undefined);
                    break;
                }
              }}
              onBlur={() => updateFocusedInput(undefined)}
            />
            {index < timeInputsIterable.length - 1 ? <span>:</span> : <></>}
          </React.Fragment>
        ))}
      </div>
    </div>
  ) : (
    <></>
  );
}

export default function MoReactDatetime({
  fieldName,
  customClassNames,
  value,
  minValue,
  maxValue,
  weekFirstDay,
  lang,
  translations,
  displayedMonth,
  displayedYear,
  timeInputs,
  onDateSelection,
  onMonthChange,
}: MoReactDatetimeParams): JSX.Element {
  // Handle custom class name
  let className = ['mo-react-datetime-wrapper'];
  if (customClassNames?.wrapper) {
    className =
      typeof customClassNames.wrapper === 'string'
        ? [...className, customClassNames.wrapper]
        : [...className, ...customClassNames.wrapper];
  }

  // Handle month change
  const [monthState, updateMonthState] = useState<
    { monthIndex: number; year: number } | undefined
  >(undefined);

  return (
    <div className={className.join(' ')}>
      <MoReactDatetimeHeader
        fieldName={fieldName}
        value={value}
        minValue={minValue}
        maxValue={maxValue}
        customClassNames={customClassNames}
        lang={lang}
        translations={translations}
        displayedMonth={
          displayedMonth !== undefined ? displayedMonth : monthState?.monthIndex
        }
        displayedYear={
          displayedYear !== undefined ? displayedYear : monthState?.year
        }
        onMonthChange={
          onMonthChange
            ? onMonthChange
            : (prev, next) => {
                updateMonthState({
                  monthIndex: next.monthIndex,
                  year: next.year,
                });
              }
        }
      />
      <MoReactDatetimeMain
        fieldName={fieldName}
        customClassNames={customClassNames}
        value={value}
        minValue={minValue}
        maxValue={maxValue}
        lang={lang}
        translations={translations}
        weekFirstDay={weekFirstDay}
        displayedMonth={
          displayedMonth !== undefined ? displayedMonth : monthState?.monthIndex
        }
        displayedYear={
          displayedYear !== undefined ? displayedYear : monthState?.year
        }
        onDateSelection={onDateSelection}
      />
      <MoReactDatetimeFooter
        fieldName={fieldName}
        customClassNames={customClassNames}
        lang={lang}
        translations={translations}
        timeInputs={timeInputs}
      />
    </div>
  );
}
