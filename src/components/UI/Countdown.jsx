import React, { useState, useEffect } from "react";

const CountDown = ({ expiryDate }) => {
  const [countdown, setCountDown] = useState("");
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const timeLeft = expiryDate - Date.now();

      if (timeLeft < 0) {
        setExpired(true);
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(timeLeft / (1000 * 60 * 60));
      const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
      const seconds = Math.floor((timeLeft / 1000) % 60);
      setCountDown(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [expiryDate]);

  if (expired) return null;

  return <div>{countdown}</div>;
};

export default CountDown;