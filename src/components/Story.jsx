

export function Story({title, desc, pic}) {
    return(<div>
        <h2>{title}</h2>
        <p>{desc}</p>
        <img src={pic} alt="" width='200px'/>
    </div>)
}