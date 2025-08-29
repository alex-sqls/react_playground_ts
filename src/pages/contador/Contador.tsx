import { useEffect, useState } from "react";

function Contador() {
  //sempre tem que se declarar o estado inicial
  const [valor, setValor] = useState(10);
  

  useEffect(() => {
    const titulo = document.getElementById("titulo")
  
      if(valor <= 0){
        document.body.style.background = 'red'
        if(titulo)titulo.innerText = "EXPLODIU"
      }else {
        document.body.style.background = 'white'
        if(titulo)titulo.innerText = "Componente Contador explosivo"
      }
  
    },[valor])

    
    const teste = () => {
      let novoValor = valor-1
      setValor(novoValor < 0 ? 10 : novoValor);
    }
  

  return (
    <>
    <h1 id="titulo">Componente Contador explosivo</h1>
    <p>O valor inicial e: {valor}</p>
    <button onClick={teste}>clique a veja</button>

    </>
  )
}

export default Contador