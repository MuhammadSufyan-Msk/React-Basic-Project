import { useEffect, useState } from "react";
import "./digitalclock.css";

export default function DigitalClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedTime = time.toLocaleTimeString();
    const formattedDate = time.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <div className="clock-container">
            <h1>🕒 Digital Clock</h1>
            <div className="clock-display">
                <span className="time">{formattedTime}</span>
                <span className="date">{formattedDate}</span>
            </div>
        </div>
    );
}
