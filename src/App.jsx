import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { computeResult } from "./utils/calculator";
import "./App.css";

function App() {
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState("");
  const [operator, setOperator] = useState("");
  const [history, setHistory] = useState("");
  const [isResultDisplayed, setIsResultDisplayed] = useState(false);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleClear = () => {
    setCurrentValue("0");
    setPreviousValue("");
    setOperator("");
    setHistory("");
    setIsResultDisplayed(false);
    setWaitingForOperand(false);
  };

  const handleNumberClick = (digit) => {
    if (isResultDisplayed) {
      setCurrentValue(digit);
      setHistory("");
      setIsResultDisplayed(false);
      setWaitingForOperand(false);
      return;
    }

    if (waitingForOperand) {
      setCurrentValue(digit);
      setWaitingForOperand(false);
      return;
    }

    if (currentValue === "0") {
      setCurrentValue(digit);
    } else {
      setCurrentValue(currentValue + digit);
    }
  };

  const handleDecimalClick = () => {
    if (isResultDisplayed) {
      setCurrentValue("0.");
      setHistory("");
      setIsResultDisplayed(false);
      setWaitingForOperand(false);
      return;
    }

    if (waitingForOperand) {
      setCurrentValue("0.");
      setWaitingForOperand(false);
      return;
    }

    if (currentValue.includes(".")) {
      return;
    }

    setCurrentValue(currentValue + ".");
  };

  const handleOperatorClick = (nextOp) => {
    if (currentValue === "Cannot divide by 0") {
      return;
    }

    const cleanCurrent = currentValue.endsWith(".")
      ? currentValue.slice(0, -1)
      : currentValue;

    if (previousValue && operator && !waitingForOperand) {
      const result = computeResult(previousValue, cleanCurrent, operator);

      if (result === "Cannot divide by 0") {
        setCurrentValue(result);
        setHistory(`${previousValue} ${operator} ${cleanCurrent}`);
        setPreviousValue("");
        setOperator("");
        setWaitingForOperand(false);
        setIsResultDisplayed(true);
        return;
      }

      setCurrentValue(result);
      setPreviousValue(result);
      setOperator(nextOp);
      setHistory(`${result} ${nextOp}`);
      setWaitingForOperand(true);
      setIsResultDisplayed(false);
      return;
    }

    if (waitingForOperand) {
      setOperator(nextOp);
      setHistory(`${previousValue} ${nextOp}`);
      return;
    }

    setCurrentValue(cleanCurrent);
    setPreviousValue(cleanCurrent);
    setOperator(nextOp);
    setHistory(`${cleanCurrent} ${nextOp}`);
    setWaitingForOperand(true);
    setIsResultDisplayed(false);
  };

  const handleEqualsClick = () => {
    if (
      currentValue === "Cannot divide by 0" ||
      !previousValue ||
      !operator ||
      waitingForOperand
    ) {
      return;
    }

    const cleanCurrent = currentValue.endsWith(".")
      ? currentValue.slice(0, -1)
      : currentValue;

    const result = computeResult(previousValue, cleanCurrent, operator);

    setHistory(`${previousValue} ${operator} ${cleanCurrent} =`);
    setCurrentValue(result);
    setPreviousValue("");
    setOperator("");
    setWaitingForOperand(false);
    setIsResultDisplayed(true);
  };

  const handleDeleteClick = () => {
    if (currentValue === "Cannot divide by 0") {
      handleClear();
      return;
    }

    if (waitingForOperand || (currentValue === "0" && operator)) {
      setCurrentValue(previousValue || "0");
      setPreviousValue("");
      setOperator("");
      setHistory("");
      setWaitingForOperand(false);
      return;
    }

    if (isResultDisplayed) {
      setHistory("");
      setIsResultDisplayed(false);
    }

    if (
      currentValue.length <= 1 ||
      (currentValue.length === 2 && currentValue.startsWith("-"))
    ) {
      setCurrentValue("0");
    } else {
      setCurrentValue(currentValue.slice(0, -1));
    }
  };

  return (
    <main className="app-container">
      <section className="calculator-card">
        <header className="calculator-header">
          <h1 className="calculator-title">Calculator</h1>
          <div className="palette-dots">
            <span className="dot dot-blue"></span>
            <span className="dot dot-pink"></span>
            <span className="dot dot-lilac"></span>
          </div>
        </header>

        <Display history={history} value={currentValue} />

        <Keypad
          onNumberClick={handleNumberClick}
          onDecimalClick={handleDecimalClick}
          onOperatorClick={handleOperatorClick}
          onEqualsClick={handleEqualsClick}
          onClearClick={handleClear}
          onDeleteClick={handleDeleteClick}
        />
      </section>
    </main>
  );
}

export default App;
