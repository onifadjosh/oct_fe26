
const Button = ({title, color, func}) => {
  // console.log(props);
  
    let myName= "sade"

    const shoutMe=(namee)=>{
        alert(`I was clicked ${namee}`)
    }
  return (
    <button className={`btn ${color}`} onClick={func}>{title}</button>
  )
}

export default Button