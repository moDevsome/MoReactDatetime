import type { AvailableTranslations } from '../available-translations';
import type { MoReactDatetimeOnDateSelection } from './mo-react-datetime-on-date-selection.model';
import type { MoReactDatetimeTranslations } from './mo-react-datetime-translations.model';

export interface MoReactDatetimeParams {
  fieldName: string;
  customClassNames?: {
    wrapper?: string | string[];
    headerDiv?: string | string[];
    mainDiv?: string | string[];
    footerDiv?: string | string[];
  };
  isDisabled?: boolean;
  isInvalid?: boolean;
  value?: Date | number; // Date | timestamp;
  maxValue?: Date | number; // Date | timestamp;
  minValue?: Date | number; // Date | timestamp
  displayedMonth?: number; // from 0 to 11
  displayedYear?: number;
  lang?: AvailableTranslations; // "en-GB" by default
  translations?: MoReactDatetimeTranslations; // Use it to overload base translations;
  weekFirstDay?: number; // Define the number of the first day of the week, can be 1 for monday or 0 for sunday (default)
  timeInputs?: {
    hour?: boolean;
    minute?: boolean;
    seconde?: boolean;
    meridiem?: 'AM-PM' | '24H';
    maxHour?: number;
    maxMinutes?: number;
    maxSecondes?: number;
  };
  onDateSelection?: (output: MoReactDatetimeOnDateSelection) => void;
  onMonthChange?: (
    previous: { monthIndex: number; year: number },
    next: { monthIndex: number; year: number },
    direction: 'BACKWARD' | 'FORWARD'
  ) => void;
}
