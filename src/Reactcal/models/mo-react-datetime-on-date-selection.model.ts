export interface MoReactDatetimeOnDateSelection {
  fieldName: string;
  event: React.MouseEvent<HTMLButtonElement>;
  newValue: {
    date: Date;
    timestamp: number;
  };
}
