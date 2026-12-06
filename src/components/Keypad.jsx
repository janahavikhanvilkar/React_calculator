import Button from "./Button";
import "./Keypad.css";

function Keypad({
  onNumberClick,
  onDecimalClick,
  onOperatorClick,
  onEqualsClick,
  onClearClick,
  onDeleteClick,
}) {
  return (
    <div className="keypad-grid">
      <Button label="C" extraClass="btn-control span-two" onClick={onClearClick} />
      <Button label="DEL" extraClass="btn-control" onClick={onDeleteClick} />
      <Button label="÷" extraClass="btn-operator" onClick={() => onOperatorClick("÷")} />

      <Button label="7" onClick={() => onNumberClick("7")} />
      <Button label="8" onClick={() => onNumberClick("8")} />
      <Button label="9" onClick={() => onNumberClick("9")} />
      <Button label="×" extraClass="btn-operator" onClick={() => onOperatorClick("×")} />

      <Button label="4" onClick={() => onNumberClick("4")} />
      <Button label="5" onClick={() => onNumberClick("5")} />
      <Button label="6" onClick={() => onNumberClick("6")} />
      <Button label="-" extraClass="btn-operator" onClick={() => onOperatorClick("-")} />

      <Button label="1" onClick={() => onNumberClick("1")} />
      <Button label="2" onClick={() => onNumberClick("2")} />
      <Button label="3" onClick={() => onNumberClick("3")} />
      <Button label="+" extraClass="btn-operator" onClick={() => onOperatorClick("+")} />

      <Button label="0" extraClass="span-two" onClick={() => onNumberClick("0")} />
      <Button label="." onClick={onDecimalClick} />
      <Button label="=" extraClass="btn-equals" onClick={onEqualsClick} />
    </div>
  );
}

export default Keypad;
