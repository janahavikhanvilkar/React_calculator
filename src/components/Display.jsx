import "./Display.css";

function Display({ history, value }) {
  const isError = value === "Cannot divide by 0";
  const mainClass = isError ? "main-display error-text" : "main-display";

  return (
    <div className="display-screen">
      <div className="history-line">{history}</div>
      <div className={mainClass}>{value}</div>
    </div>
  );
}

export default Display;
