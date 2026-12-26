import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);

  const handleStop = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const formatTime = () => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return [hours, minutes, secs]
      .map(value => String(value).padStart(2, "0"))
      .join(":");
  };

  return (
    <div className="app-container">
      <div className="timer-card">

        <div className="timer-icon">⏱</div>

        <h1>Digital Timer</h1>
        <p className="subtitle">
          Track your time. Stay productive.
        </p>

        <div className="timer-display">
          {formatTime()}
        </div>

        <div className="timer-status">
          <span className={isRunning ? "status-dot active" : "status-dot"}></span>
          {isRunning ? "Timer Running" : "Timer Stopped"}
        </div>

        <div className="button-group">
          <button
            className="start-btn"
            onClick={handleStart}
            disabled={isRunning}
          >
            ▶ Start
          </button>

          <button
            className="stop-btn"
            onClick={handleStop}
            disabled={!isRunning}
          >
            ❚❚ Stop
          </button>

          <button
            className="reset-btn"
            onClick={handleReset}
          >
            ↻ Reset
          </button>
        </div>

        <div className="timer-footer">
          React Hooks Practice | useState + useEffect
        </div>

      </div>
    </div>
  );
}

export default App;