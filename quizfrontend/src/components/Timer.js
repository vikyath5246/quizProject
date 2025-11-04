import React, { useEffect, useState, useRef } from 'react';

function Timer({ durationMinutes, onTimeUp }) {
  const [seconds, setSeconds] = useState(durationMinutes * 60);
  const timeUpCalledRef = useRef(false);
  const onTimeUpRef = useRef(onTimeUp);

  // Update ref when onTimeUp changes
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (seconds <= 0 && !timeUpCalledRef.current) {
      timeUpCalledRef.current = true;
      // Use setTimeout to call onTimeUp outside of render cycle
      setTimeout(() => {
        onTimeUpRef.current();
      }, 0);
      return;
    }

    if (timeUpCalledRef.current) {
      return;
    }

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1 && !timeUpCalledRef.current) {
          timeUpCalledRef.current = true;
          // Call onTimeUp outside of setState
          setTimeout(() => {
            onTimeUpRef.current();
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const isWarning = minutes < 1;

  return (
    <div className={`timer ${isWarning ? 'text-danger' : ''}`}>
      <h4>
        {String(minutes).padStart(2, '0')}:{String(remainingSeconds).padStart(2, '0')}
      </h4>
    </div>
  );
}

export default Timer;

