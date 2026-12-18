import { useState } from "react";
import "./Calculator.css";

const buttons = [
  ["C", "⌫", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

function calculateExpression(expression) {
  const tokens = expression.match(
    /(?:\d+\.?\d*|\.\d+)|[+\-×÷]/g
  );

  if (
    !tokens ||
    tokens.join("") !== expression.replace(/\s/g, "")
  ) {
    throw new Error("Invalid expression");
  }

  let position = 0;

  function number() {
    if (tokens[position] === "-") {
      position++;
      return -number();
    }

    if (tokens[position] === "+") {
      position++;
      return number();
    }

    const token = tokens[position++];

    if (!token || !/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
      throw new Error("Invalid number");
    }

    return Number(token);
  }

  function term() {
    let result = number();

    while (["×", "÷"].includes(tokens[position])) {
      const operator = tokens[position++];
      const next = number();

      if (operator === "÷" && next === 0) {
        throw new Error("Cannot divide by zero");
      }

      result =
        operator === "×" ? result * next : result / next;
    }

    return result;
  }

  function sum() {
    let result = term();

    while (["+", "−"].includes(tokens[position])) {
      const operator = tokens[position++];
      const next = term();

      result = operator === "+" ? result + next : result - next;
    }

    return result;
  }

const result = sum();
  
  if (position !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Invalid expression");
  }

  return Number(result.toPrecision(12));
}

function App() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");

  function handleClick(value) {
    setError("");

    if (value === "C") {
      setDisplay("0");
      setFinished(false);
      return;
    }

    if (value === "⌫") {
      setDisplay((old) =>
        old === "Error" || old.length <= 1
          ? "0"
          : old.slice(0, -1)
      );
      setFinished(false);
      return;
    }

    if (value === "=") {
      try {
        const result = calculateExpression(display);

        setHistory((old) =>
          [
            { expression: display, result: String(result) },
            ...old,
          ].slice(0, 10)
        );

        setDisplay(String(result));
        setFinished(true);
      } catch {
        setDisplay("Error");
        setError("Check your calculation");
        setFinished(true);
        
      }

      return;
    }

    if (display === "Error" || finished) {
      setDisplay(
        ["+", "−", "×", "÷"].includes(value) && display !== "Error"
          ? display + value
          : value === "."
            ? "0."
            : ["+", "−", "×", "÷"].includes(value)
              ? "0" + value
              : value
      );
      setFinished(false);
      return;
    }

    if (value === "%") {
      try {
        setDisplay(
          String(Number((calculateExpression(display) / 100).toPrecision(12)))
        );
        setFinished(false);
      } catch {
        setError("Enter a valid number first");
      }
      return;
    }

    setDisplay((old) => {
      if (["+", "−", "×", "÷"].includes(value)) {
        if (old === "0" && value !== "−") return old;
        if (["+", "−", "×", "÷"].includes(old.slice(-1))) {
          return old.slice(0, -1) + value;
        }
        return old + value;
      }

      if (value === ".") {
        const lastNumber = old.split(/[+−×÷]/).pop();
        if (lastNumber.includes(".")) return old;
      }

      if (old === "0" && value !== ".") return value;
      return old + value;
    });
  }

  return (
    <main className={`app ${darkMode ? "dark" : ""}`}>
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">▦</div>
          <div>
            <h1>Digital Calculator</h1>
            <p>Simple · Fast · Reliable</p>
          </div>
        </div>

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light" : "☾ Dark"}
        </button>
      </header>

      <section className="workspace">
        <div className="calculator">
          <div className="display">
            <div className="display-label">Your calculation</div>
            <div className="display-value" aria-live="polite">
              {display}
            </div>
          </div>

          <div className="buttons">
            {buttons.flat().map((button) => (
              <button
                key={button}
                onClick={() => handleClick(button)}
                className={[
                  "calc-button",
                  ["÷", "×", "−", "+"].includes(button)
                    ? "operator"
                    : "",
                  button === "=" ? "equals" : "",
                  button === "C" ? "clear" : "",
                  button === "0" ? "zero" : "",
                ].join(" ")}
              >
                {button}
              </button>
            ))}
          </div>

          {error && <p className="error-message">{error}</p>}
        </div>

        <aside className="history-panel">
          <div className="history-heading">
            <h2>◷ History</h2>
            <button
              className="clear-history"
              onClick={() => setHistory([])}
            >
              Clear All
            </button>
          </div>

          {history.length === 0 ? (
            <p className="empty-history">
              Your calculations will appear here.
            </p>
          ) : (
            <div className="history-list">
              {history.map((item, index) => (
                <button
                  className="history-item"
                  key={`${item.expression}-${index}`}
                  onClick={() => {
                    setDisplay(item.result);
                    setFinished(true);
                    setError("");
                  }}
                >
                  <span>{item.expression}</span>
                  <strong>= {item.result}</strong>
                </button>
              ))}
            </div>
          )}

          <div className="theme-card">
            <span className="theme-symbol">
              {darkMode ? "☾" : "☀"}
            </span>
            <div>
              <strong>Change Theme</strong>
              <p>Switch between light and dark mode</p>
            </div>
            <button
              className={`switch ${darkMode ? "active" : ""}`}
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
            >
              <span />
            </button>
          </div>
        </aside>
      </section>

      <footer>
        <p>Digital Calculator · Built with React</p>
        <p>HTML · CSS · JavaScript</p>
      </footer>
    </main>
  );
}

export default App;