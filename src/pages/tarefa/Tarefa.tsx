import { useEffect, useRef, useState } from "react"

function Tarefa() {

  let [completed, setCompleted] = useState(false)
  let [tarefa, setTarefa] = useState('')
  //nao e recomendado usar o get ELEMENT no react
  const refTitulo = document.getElementById("h3")
  //o use effect aciona quando se muda algum estado
  useEffect(() => {

    if(completed){
      setTarefa('Olha mudei de cor!')
    }else {
      setTarefa('olha eu')
    }

  },[completed])


  return (
    <>
    <h3 id="h3">{tarefa}</h3>
    <button
  onClick={() => {
    setCompleted(!completed);
    if(refTitulo) refTitulo.style.background = completed ? "white" : "blue";
  }}
>
  {completed ? "desfazer" : "colorir"}
</button>


    </>
  )
}

export default Tarefa