import { useState } from "react";
import "./calculator.css";

export default function Calculator() {
    const [input, setInput] = useState("");

    const handleClick = (value) => {
        setInput((prev) => prev + value);
    };

    const clearInput = () => {
        setInput("");
    };

    const calculateResult = () => {
        try {
            // Evaluate expression safely
            const result = eval(input); // (For learning; not for production use)
            setInput(result.toString());
        } catch (error) {
            setInput("Error");
        }
    };

    return (
        <div className="calculator-container">
            <h1>🧮 Simple Calculator</h1>
            <input
                type="text"
                className="calculator-display"
                value={input}
                readOnly
            />

            <div className="calculator-buttons">
                {["7", "8", "9", "/",
                    "4", "5", "6", "*",
                    "1", "2", "3", "-",
                    "0", ".", "=", "+"].map((btn) => (
                        <button
                            key={btn}
                            onClick={() => (btn === "=" ? calculateResult() : handleClick(btn))}
                        >
                            {btn}
                        </button>
                    ))}
                <button className="clear-btn" onClick={clearInput}>C</button>
            </div>
        </div>
    );
}
