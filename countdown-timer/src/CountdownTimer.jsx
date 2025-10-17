import { useState, useEffect, useRef } from "react";
import "./countdowntimer.css";

export default function CountdownTimer() {
    const [seconds, setSeconds] = useState(60);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (isRunning && seconds > 0) {
            intervalRef.current = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
        }

        if (seconds === 0) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
        }

        return () => clearInterval(intervalRef.current);
    }, [isRunning, seconds]);

    const startTimer = () => {
        if (seconds > 0) setIsRunning(true);
    };

    const pauseTimer = () => {
        setIsRunning(false);
        clearInterval(intervalRef.current);
    };

    const resetTimer = () => {
        setIsRunning(false);
        clearInterval(intervalRef.current);
        setSeconds(60);
    };

    const handleInputChange = (e) => {
        const value = parseInt(e.target.value, 10);
        if (!isNaN(value)) setSeconds(value);
    };

    return (
        <div className="timer-container">
            <h1>⏳ Countdown Timer</h1>

            <div className="timer-display">
                {seconds > 0 ? `${seconds}s` : "Time’s up!"}
            </div>

            <input
                type="number"
                min="1"
                value={seconds}
                onChange={handleInputChange}
                disabled={isRunning}
                className="timer-input"
            />

            <div className="button-section">
                <button onClick={startTimer} disabled={isRunning}>
                    Start
                </button>
                <button onClick={pauseTimer}>Pause</button>
                <button className="reset" onClick={resetTimer}>
                    Reset
                </button>
            </div>
        </div>
    );
}
