import { useState, useEffect } from "react";

function Timer() {

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);


  
  useEffect(() => {

    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
      console.log("Timer cleared");
    };

  }, [isRunning]);

  return (
    <>
      <h1>Timer</h1>

      <h4>Seconds: {seconds}</h4>

      <button onClick={() => setIsRunning(true)}>
        Start
      </button>
    </>
  );
}

export default Timer;