import { useState } from "react";
import {useEffect} from "react";
function Counter() {
    const [count, setCount] = useState(0);
    const [showMessage, setShowMessage] = useState(false);

    function increment() {
        setCount(count + 1);
    }

    function handleClick() {
        console.log("Button clicked!");
        setShowMessage(true);
    }

    useEffect(() => {
        console.log("Count changed");
    
    }, [count]);


    return (
        <>
            <h1>Counter: {count}</h1>
            <button onClick={increment}>Increment</button>
            <button onClick={handleClick}>Click  Me</button>
            {showMessage && <h1>Button clicked!</h1>}
        </>
    );
}

export default Counter