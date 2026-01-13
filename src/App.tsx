import { useState } from 'react';
import MoReactDatetime from './Reactcal/MoReactDatetime.component';

function App() {
  const [raceDayFieldValue, setRaceDayFieldValue] = useState(new Date());

  return (
    <>
      <div>Race day : {raceDayFieldValue.getDate()}</div>
      <MoReactDatetime
        fieldName={'raceDay'}
        onDateSelection={(input) => setRaceDayFieldValue(input.newValue.date)}
        weekFirstDay={1}
        value={raceDayFieldValue}
      />
    </>
  );
}

export default App;
