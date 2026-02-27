import {useReducer, useEffect, useMemo} from "react"
import { activityReducer, initialState } from "./reducers/activity-reducer"
import Form from "./components/form"
import ActivityList from "./components/activityList"
import CaloriesTracker from "./components/caloriesTracker"


function App() {

  const [state, dispatch] = useReducer (activityReducer, initialState)
  
  useEffect (() => {
    localStorage.setItem('activities', JSON.stringify(state.activities))
  }, [state.activities])

  const canRestartApp = () => useMemo(()=> state.activities.length, [state.activities])

  return (
    <>
      <header className="bg-red-100 py-3"> 
        <div className="max-w-4xl mx-auto flex justify-between"> 
          <h1 className="text-center text-lg text-white font-bold uppercase">
            Contador de Calorias
          </h1>

          <button
          className= "bg-slate-600 hover:bg-slate-900 p-2 font-bold uppercase text-white cursor-pointer rounded-lg text-sm disabled: opacity-10"
          disabled = {!canRestartApp}
          onClick={ () => dispatch({type: 'restart-app'})}>
            Reiniciar App
          </button>
          

        </div>
      </header>

      <section className="bg-red-300 py-20 px-5">
        <div className="max-w-4xl mx-auto">
      <Form 
         dispatch={dispatch}
         state={state}
      />
        </div>
      </section>

      <section className=" bg-red-100 py-10"> 
        <div className="max-w-4xl mx-auto">
          <CaloriesTracker
          activities={state.activities}/> 
        </div>
      </section>

      <section className="p-10 mx-auto max-w-4xl"> 
        <ActivityList
          activities={state.activities}
          dispatch= {dispatch}
        /> 
      </section>
    </>
  )
}

export default App
