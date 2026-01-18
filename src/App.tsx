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
        value={raceDayFieldValue}
        lang={'fr-FR'}
      />
    </>
  );
}

export default App;
