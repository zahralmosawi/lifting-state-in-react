const IngredientList = ({ingredients, addToBurger}) => {
  return <ul> {
    ingredients.map((i, index)=>{
        return <>
        <li style={{ backgroundColor: i.color }} key={index}>
            <p>{i.name}</p>
            <button onClick={()=> (addToBurger(i))}>+</button>
        </li>
        </>
    })
    }
    </ul>
}

export default IngredientList