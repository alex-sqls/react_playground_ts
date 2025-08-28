import { useState } from "react";

function Contador() {
  //sempre tem que se declarar o estado inicial
  const [valor, setValor] = useState(10);

  function handleClick() {
    setValor(valor-1)
    if(valor <= 0) document.body.style.background = 'red'
    
    if(valor < 0) {
    setValor(10)
    document.body.style.background = 'white'
    }
  }

  return (
    <>
    <h1>Componente Contador explosivo</h1>
    <p>O valor inicial e: {valor}</p>
    <button onClick={handleClick}>clique a veja</button>

    </>
  )
}

export default Contador