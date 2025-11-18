import { useEffect, useState } from "react";


const colors = {
    red: "bg-red-500 animate-pulse",
    yellow: "bg-yellow-500 animate-pulse",
    green: "bg-green-500 animate-pulse",
}

type TrafficLightColor = keyof typeof colors;

const UseTrafficLight = () => {

    const [light, setLight] = useState<TrafficLightColor>("red")
    const [countdown, setCountdown] = useState(5)

    //HOOK ENCARGADO DEL CONTADOR
    useEffect(() => {
        //SI COUNTDOWN ES 0 NO HAGAS NADA
        if (countdown === 0) {
            return;
        }

        //DE LO CONTRARIO
        // crea un intervalo que cada (1 segundo) reste 1 al countdown y así cambie su estado
        const intervalId = setInterval(() => {
            setCountdown(prev => prev - 1)
        }, 1000)

        //Función nativa de JS para limpiar el intervalo
        // CUANDO el componente se desmonte o countdown cambie
        //  limpia el intervalo (evita fugas de memoria)
        return () => { clearInterval(intervalId) }

    }, [countdown]) //Se ejecuta el código cada vez que la dependencia cambia

    //HOOK ENCARGADO DEL CAMBIO DE LUZ
    useEffect(() => {

        //CUANDO LLEGA A 0 LA CONDICION NO ES TRUE
        if (countdown > 0) return;

        //AUTOMATICAMENTE PCAMBIA EL ESTADO DEL CONTADOR A 5
        setCountdown(5)

        //EVALUA EL ESTADO ACTUAL DE LA LUZ PARA VER A QUE OTRO LUZ DEBE ACTUALIZAR EL ESTADO
        if (light === 'red') {
            setLight('green');
            return;
        }
        if (light === 'yellow') {
            setLight('red');
            return;
        }
        if (light === 'green') {
            setLight('yellow');
            return;
        }

    }, [countdown, light])

    return {
        light,
        countdown,
        colors,

        percentage: (countdown / 5) * 100,
        greenLight: light == "green" ? colors.green : "bg-gray-500",
        redLight: light == "red" ? colors.red : "bg-gray-500",
        yellowLight: light == "yellow" ? colors.yellow : "bg-gray-500"
    }

}




export default UseTrafficLight