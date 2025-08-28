///existe dois tipos de props - interface e 
interface cardProps{
    titulo:string;
    texto: string;
    img: string
    op?: number
}

//quem usa o modelo de interfacew e ovrigado a usar suas propriedades
function Card(props: cardProps) {
    
    return (
        <>
        <h1>Card</h1>
        <h2>{props.titulo}</h2>
        <p>{props.texto}</p>
        <p>{props.op}</p>
        <img src={props.img} alt="" width="500px" />
        </>
    )
}

export default Card