import React, { useState, useEffect } from "react";

const CountDown = ({ expiryDate }) => {
    const [ countdown, setCountDown] = useState("")
    
    useEffect(() => {
        const interval = setInterval(() => {
            
            const timeLeft = expiryDate - Date.now();
            
            if (timeLeft < 0) {
                setCountDown("Expired")
                return;
            }

            const hours = Math.floor(timeLeft / (1000 * 60 * 60))
            const minutes = Math.floor((timeLeft / (1000 * 60)) % 60)
            const seconds = Math.floor((timeLeft / 1000) % 60)
            setCountDown(`${hours}h ${minutes}m ${seconds}s`)
        }, 1000)

        return () => clearInterval(interval)
    }, [expiryDate])


  return (
    <div>{countdown}</div>
  );
};

export default CountDown;