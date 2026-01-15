import { useState, useEffect } from "react";

export default function Counter() {
    let [count, setCount] = useState(0);

    let increment = () => {
        setCount(count + 1);
    }

    let decrement = () => {
        setCount(count - 1);
    }

    let reset = () => {
        setCount(0);
    }

    useEffect(() => {
        console.log("count is changed to", count);
    }, [count]);

    return (
        <div>
            <h1>count = {count} </h1>
            <button onClick={increment}>Increment</button>
            <br/>
            <button onClick={decrement}>Decrement</button>
            <br/>
            <button onClick={reset}>Reset</button>
        </div>
    )
}