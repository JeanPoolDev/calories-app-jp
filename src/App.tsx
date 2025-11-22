import { useEffect, useReducer } from "react"
import { Activities } from "./components/Activities"
import { ActivityReducer, initialState } from "./reducer/activity-reducee"
import { Form } from "./components/Form"

function App() {

  const [state, dispatch] = useReducer(ActivityReducer, initialState);

  useEffect(() => {
    localStorage.setItem('activity', JSON.stringify(state.activities));
  }, [state.activities]);

  const totalCalories = state.activities.reduce((acc, curret) => {

    if (curret.category === 1) {
      acc.consumidas += curret.calories
    } else {
      acc.ejercicio += curret.calories
    }

    return acc;
  }, { consumidas: 0, ejercicio: 0 });

  return (
    <>
      <section className="max-w-4xl m-auto bg-black p-10 rounded-t-lg shadow flex
        justify-between items-center">
        <h1 className="text-white text-2xl font-semibold">Contador de Calorias</h1>
        <button
          onClick={() => dispatch({ type: 'reset-app' })}
          className="bg-[#c4e860] py-2 px-6 rounded-xl font-semibold cursor-pointer">
          Retear
        </button>
      </section>

      <section className="max-w-4xl m-auto bg-white p-10 rounded-b-lg shadow">
        <Form state={state} dispatch={dispatch} />
      </section>


      <section className="max-w-4xl m-auto py-10 flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-1/2 space-y-4 h-[500px] overflow-y-auto">
          {
            state.activities.map(activity => (
              <Activities key={activity.id} activity={activity} dispatch={dispatch} />
            ))
          }
        </div>

        <div className="w-full md:w-1/2 bg-black rounded-4xl p-6">
          <p className="text-white font-bold text-xl mb-4 h-[10%]">RESUMEN DE CALORÍAS</p>

          <div className="h-[80%] grid grid-rows-3 gap-4">

            <div className="bg-[#c4e860] rounded-lg py-2 px-4">
              <p className="text-xl font-semibold">Consumidas</p>
              <p className="text-end text-4xl">{totalCalories.consumidas}</p>
            </div>

            <div className="bg-[#c4e860] rounded-lg py-2 px-4">
              <p className="text-xl font-semibold">Ejercicio</p>
              <p className="text-end text-4xl">{totalCalories.ejercicio}</p>
            </div>

            <div className="bg-[#c4e860] rounded-lg py-2 px-4">
              <p className="text-xl font-semibold">Diferencia</p>
              <p className="text-end text-4xl">{totalCalories.consumidas - totalCalories.ejercicio}</p>
            </div>

          </div>

        </div>

      </section>
    </>
  )
}

export default App
