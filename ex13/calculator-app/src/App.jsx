import { useState } from "react";
import "./App.css";

// -- Button Component --
function CalcButton({ label, onClick, variant }) {
  return (
    <button
      className={`calc-btn calc-btn--${variant}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}

// -- Display Component --
function Display({ expression, result }) {
  return (
    <div className="display">
      <div className="display__expression">{expression || "\u00A0"}</div>
      <div className="display__result">{result}</div>
    </div>
  );
}

// -- Calculator Component --
function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [evaluated, setEvaluated] = useState(false);

  const operators = ["+", "-", "x", "/"];

  const handleInput = (label) => {
    switch (label) {
      case "C":
        setExpression("");
        setResult("0");
        setEvaluated(false);
        break;

      case "DEL":
        if (evaluated) {
          setExpression("");
          setResult("0");
          setEvaluated(false);
        } else {
          const trimmed = expression.slice(0, -1);
          setExpression(trimmed);
          setResult(trimmed || "0");
        }
        break;

      case "=":
        if (!expression) return;
        try {
          const sanitized = expression.replace(/x/g, "*");
          if (!/^[0-9+\-*/.() \s]+$/.test(sanitized)) {
            setResult("Error");
            return;
          }
          // eslint-disable-next-line no-new-func
          const val = Function('"use strict"; return (' + sanitized + ")")();
          const formatted = isFinite(val)
            ? parseFloat(val.toFixed(10)).toString()
            : "Error";
          setResult(formatted);
          setExpression(expression + " =");
          setEvaluated(true);
        } catch {
          setResult("Error");
          setEvaluated(true);
        }
        break;

      case "%":
        if (!expression || evaluated) return;
        try {
          const sanitized = expression.replace(/x/g, "*");
          if (!/^[0-9+\-*/.() \s]+$/.test(sanitized)) return;
          // eslint-disable-next-line no-new-func
          const val = Function('"use strict"; return (' + sanitized + ")")();
          const pct = (val / 100).toString();
          setExpression(pct);
          setResult(pct);
        } catch {
          setResult("Error");
        }
        break;

      case "+/-":
        if (!expression || evaluated) return;
        setExpression(
          expression.startsWith("-") ? expression.slice(1) : "-" + expression
        );
        break;

      default: {
        const isOp = operators.includes(label);
        if (evaluated) {
          setExpression(isOp ? result + label : label);
          setResult(label);
          setEvaluated(false);
          return;
        }
        if (isOp && expression && operators.includes(expression.slice(-1))) {
          setExpression(expression.slice(0, -1) + label);
          return;
        }
        const next = expression + label;
        setExpression(next);
        setResult(label);
      }
    }
  };

  const buttons = [
    [
      { label: "C", v: "clear" },
      { label: "+/-", v: "fn" },
      { label: "%", v: "fn" },
      { label: "/", v: "operator" },
    ],
    [
      { label: "7", v: "number" },
      { label: "8", v: "number" },
      { label: "9", v: "number" },
      { label: "x", v: "operator" },
    ],
    [
      { label: "4", v: "number" },
      { label: "5", v: "number" },
      { label: "6", v: "number" },
      { label: "-", v: "operator" },
    ],
    [
      { label: "1", v: "number" },
      { label: "2", v: "number" },
      { label: "3", v: "number" },
      { label: "+", v: "operator" },
    ],
    [
      { label: "DEL", v: "backspace" },
      { label: "0", v: "number" },
      { label: ".", v: "number" },
      { label: "=", v: "equals" },
    ],
  ];

  return (
    <div className="calculator">
      <h2 className="calculator__title">React Calculator</h2>
      <Display expression={expression} result={result} />
      <div className="calculator__buttons">
        {buttons.flat().map(({ label, v }) => (
          <CalcButton
            key={label}
            label={label}
            onClick={handleInput}
            variant={v}
          />
        ))}
      </div>
    </div>
  );
}

// -- App Root --
export default function App() {
  return (
    <div className="app">
      <Calculator />
    </div>
  );
}
