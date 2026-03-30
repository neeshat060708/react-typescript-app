import { useState } from "react";

const Counter:React.FC = () =>{
 
    const [count, setCount] = useState<number>(0)

    const increment = ()=>{setCount(prevCount => prevCount+1)}
    const decrement = ()=>{setCount(prevCount =>prevCount-1)}
    const reset = () =>{setCount(0)}

    return(
        <div>
            <p>Count:{count}</p>
            <button onClick={increment}>Increase</button>
            <button onClick={decrement}>Decrease</button>
            <button onClick={reset}>Reset</button>
        </div>
    )

}

export default Counter