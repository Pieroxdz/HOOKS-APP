import { useState } from "react"

const UseCounter = (initialValue: number = 1) => {

    const [counter, setCounter] = useState(initialValue)

    const increment = () => {
        setCounter(prev => prev + 1)
    }

    const decrement = () => {
        if (counter <= 1) {
            return //Ya que la pokedex inicia en el num 1
        }
        setCounter(prev => prev - 1)
    }

    return {
        counter,

        increment,
        decrement
    }
}

export default UseCounter