import { useState } from 'react';
import MoReactDatetime from './Reactcal/MoReactDatetime.component';

function App() {
  const [raceDayFieldValue, setRaceDayFieldValue] = useState(
    new Date(2026, 2, 22)
  );

  return (
    <>
      <div>Race day : {raceDayFieldValue.toString()}</div>
      <MoReactDatetime
        fieldName={'raceDay'}
        onDateSelection={(input) => setRaceDayFieldValue(input.newValue.date)}
        weekFirstDay={1}
        minValue={new Date(2026, 1, 18)}
        maxValue={new Date(2026, 3, 30)}
        value={raceDayFieldValue}
        lang={'fr-FR'}
        timeInputs={{ hour: true, minute: true, seconde: true }}
      />
    </>
  );
}

export default App;
