import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculate = (operation) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setError("Ingrese números válidos");
      setResult(null);
      return;
    }

    setError("");
    switch (operation) {
      case "sum":
        setResult(n1 + n2);
        break;
      case "sub":
        setResult(n1 - n2);
        break;
      case "mul":
        setResult(n1 * n2);
        break;
      case "div":
        if (n2 === 0) {
          setError("No se puede dividir entre cero");
          setResult(null);
        } else {
          setResult(n1 / n2);
        }
        break;
      default:
        setResult(null);
    }
  };

  return (
    <div>
      <h1>Calculadora Básica</h1>
      <input type="number" value={num1} onChange={e => setNum1(e.target.value)} placeholder="Número 1"/>
      <input type="number" value={num2} onChange={e => setNum2(e.target.value)} placeholder="Número 2"/>
      <div>
        <button onClick={() => calculate("sum")}>Sumar</button>
        <button onClick={() => calculate("sub")}>Restar</button>
        <button onClick={() => calculate("mul")}>Multiplicar</button>
        <button onClick={() => calculate("div")}>Dividir</button>
      </div>
      {error && <p style={{color: "red"}}>{error}</p>}
      {result !== null && <p>Resultado: {result}</p>}
    </div>
  );
}

export default Calculator;
