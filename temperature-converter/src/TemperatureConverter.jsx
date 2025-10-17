import { useState } from "react";
import "./temperatureconverter.css";

export default function TemperatureConverter() {
    const [temperature, setTemperature] = useState("");
    const [scale, setScale] = useState("Celsius");
    const [converted, setConverted] = useState(null);

    const convertTemperature = () => {
        let result;

        if (scale === "Celsius") {
            result = (temperature * 9) / 5 + 32; // Celsius → Fahrenheit
        } else {
            result = ((temperature - 32) * 5) / 9; // Fahrenheit → Celsius
        }

        setConverted(result.toFixed(2));
    };

    const resetFields = () => {
        setTemperature("");
        setConverted(null);
    };

    return (
        <div className="converter-container">
            <h1>🌡️ Temperature Converter</h1>

            <div className="input-section">
                <input
                    type="number"
                    placeholder="Enter value"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                />

                <select value={scale} onChange={(e) => setScale(e.target.value)}>
                    <option value="Celsius">Celsius → Fahrenheit</option>
                    <option value="Fahrenheit">Fahrenheit → Celsius</option>
                </select>
            </div>

            <div className="button-section">
                <button onClick={convertTemperature}>Convert</button>
                <button className="reset" onClick={resetFields}>
                    Reset
                </button>
            </div>

            {converted !== null && (
                <div className="result">
                    <p>
                        {temperature}° {scale} ={" "}
                        <strong>
                            {converted}° {scale === "Celsius" ? "Fahrenheit" : "Celsius"}
                        </strong>
                    </p>
                </div>
            )}
        </div>
    );
}
