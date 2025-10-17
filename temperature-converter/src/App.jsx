import TemperatureConverter from "./TemperatureConverter";

function App() {
    return (
        <div className="App" style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            backgroundColor: "#f1f5f9"
        }}>
            <TemperatureConverter />
        </div>
    );
}

export default App;
