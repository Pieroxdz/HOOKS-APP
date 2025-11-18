import UseCounter from "../hooks/UseCounter";
import UsePokemon from "../hooks/UsePokemon";

export const PokemonPage = () => {


    const { counter, increment, decrement } = UseCounter()
    const { pokemon, isLoading, formattedId } = UsePokemon({ id: counter })

    if (isLoading) { //SI ESTÁ CARGANGO EJECUTA LO SGTE....
        return (
            <div className="bg-gradient flex flex-col items-center">
                <h1 className="text-2xl font-thin text-white">Pokémon</h1>
                <h3 className="text-xl font-bold text-white">Cargando ...</h3>
            </div>
        );
    }

    if (!pokemon) { //SI EL POKEMON NO EXISTE EJECUTA LO SGTE....
        return (
            <div className="bg-gradient flex flex-col items-center">
                <h1 className="text-2xl font-thin text-white">Pokémon</h1>
                <h3 className="text-xl font-bold text-white">No encontrado</h3>
            </div>
        );
    }

    return (
        <div className="bg-gradient flex flex-col items-center">
            <h1 className="text-2xl font-thin text-white">Pokémon</h1>
            <h3 className="text-xl font-bold text-white">#{formattedId} {pokemon?.name} </h3>
            <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${counter}.png`}
                alt=""
            />

            <div className="flex gap-2">

                <button
                    onClick={decrement}
                    className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
                    Anterior
                </button>

                <button
                    onClick={increment}
                    className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
                    Siguiente
                </button>

            </div>
        </div>
    );
};