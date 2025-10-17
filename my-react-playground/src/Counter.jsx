import { useState } from "react";
import "./Counter.css";


export default function Counter() {
    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);

    const increment = () => setCount(prev => prev + step);
    const decrement = () => {
        if (count - step < 0) return alert("!Negative value not Allowed");
        setCount(prev => prev - step);
    };
    const reset = () => setCount(0);

    return(
        <div className="counter-container">
            <h1>Counter App</h1>

            <div className="count-display">
                {count}
            </div>

            <div className="btn-grp">
                <button onClick={decrement}>-</button>
                <button onClick={reset}>Reset</button>
                <button onClick={increment}>+</button>
            </div>

            <div className="step-input">
                <label>
                    Step: 
                </label>
                <input type="number" value={step} min={1} onChange={e => setStep(Number(e.target.value))} />
            </div>
        </div>
    )
}