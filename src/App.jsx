import { useState } from 'react'
import './App.css'

function App() {

  const [notas, setNotas] = useState({ n1: "", n2: "", n3: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (value !== "" && (parseFloat(value) < 1 || parseFloat(value) > 7)) {
      return; 
    }
    
    setNotas({ ...notas, [name]: value });
  };

  const num1 = parseFloat(notas.n1) || 0;
  const num2 = parseFloat(notas.n2) || 0;
  const num3 = parseFloat(notas.n3) || 0;
  
  const promedio = (num1 + num2 + num3) / 3;
  const esAprobado = promedio >= 4.0;

  return (
    <div className="card">
      <h1>Calculadora de Notas</h1>
      
      <div className="input-group">
        <label>Nota 1</label>
        <input type="number" name="n1" value={notas.n1} onChange={handleChange} placeholder="1.0 - 7.0" step="0.1"/>
      </div>

      <div className="input-group">
        <label>Nota 2</label>
        <input type="number" name="n2" value={notas.n2} onChange={handleChange} placeholder="1.0 - 7.0" step="0.1"/>
      </div>

      <div className="input-group">
        <label>Nota 3</label>
        <input type="number" name="n3" value={notas.n3} onChange={handleChange} placeholder="1.0 - 7.0" step="0.1"/>
      </div>

      {notas.n1 && notas.n2 && notas.n3 && (
        <div className="result-box">
          <span>Su promedio es:</span>
          <strong className={`promedio-num ${esAprobado ? 'app-text' : 'rep-text'}`}>
            {promedio.toFixed(1)}
          </strong>
          <span className={esAprobado ? 'app-text' : 'rep-text'}>
            {esAprobado ? 'ESTA APROBADO' : 'ESTA REPROBADO'}
          </span>
        </div>
      )}
    </div>
  )
}

export default App