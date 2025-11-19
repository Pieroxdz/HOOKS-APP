import { useEffect, useState } from "react";

const estados = {
    estadoUno: "Seleccionando productos",
    estadoDos: "Procesando pago",
    estadoTres: "Preparando productos",
    estadoCuatro: "Producto entregado"
}

type EstadoDeCompra = keyof typeof estados;

const VendingMachine = () => {

    const [estadoActual, setEstadoActual] = useState<EstadoDeCompra>("estadoUno")

    useEffect(() => {
        if (estadoActual === "estadoUno") return; //Early return

        if (estadoActual === "estadoDos") {
            // Espera 3s y pasa al siguiente
            const timer = setTimeout(() => {
                setEstadoActual("estadoTres");
            }, 3000);

            return () => clearTimeout(timer);
        }

        if (estadoActual === "estadoTres") {
            const timer = setTimeout(() => {
                setEstadoActual("estadoCuatro");
            }, 3000);

            return () => clearTimeout(timer);
        }

        if (estadoActual === "estadoCuatro") {
            const timer = setTimeout(() => {
                setEstadoActual("estadoUno");
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [estadoActual]);

    const handleComprar = () => {
        if (estadoActual === "estadoUno") {
            setEstadoActual("estadoDos");
        }
    };


    return (
        <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-xl p-6 text-center">

            {/* Título */}
            <h1 className="text-2xl font-bold mb-4">Máquina Expendedora</h1>

            {/* Estado actual */}
            <div
                className="text-xl font-semibold mb-6 py-3 rounded-lg bg-gray-200"
            >
                {estados[estadoActual]}
            </div>

            {/* Botón Para cambiar el estado */}
            <button
                className={`w-full py-2 text-white rounded-lg transition ${estadoActual === "estadoUno" ? "bg-blue-400 cursor-pointer" : "bg-gray-500 cursor-not-allowed"}`}
                onClick={handleComprar}
                disabled={estadoActual !== "estadoUno"}
            >
                Comprar
            </button>
        </div>
    );

}

export default VendingMachine