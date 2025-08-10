const BurgerStack = ({stack, removeFromBurger}) => {
  return (
    <ul>
        {
            stack.map((i, index)=>{
                return (<li key={index} style={{ backgroundColor: i.color }}>
                    {i.name}
                    <button onClick={()=>(removeFromBurger(index))}>X</button>
                </li>)
            })
        }
    </ul>
  )
}

export default BurgerStack;