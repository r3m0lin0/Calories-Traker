import type { Activity } from "../types"
import { categories } from '../data/categories'
import { useMemo, type Dispatch } from "react"
import {PencilSquareIcon, XCircleIcon} from '@heroicons/react/24/outline'
import type { ActivityActions } from "../reducers/activity-reducer"

type ActivityListProps = {
    activities: Activity [],
    dispatch: Dispatch<ActivityActions>
}

export default function ActivityList({activities, dispatch} : ActivityListProps) {

    const categoryName = useMemo(() => 
        (category: Activity['category']) => categories.map (cat => cat.id === category ? cat.name: '')
     , [activities]);

    return (
        <> 
         <h2 className="text-2xl font-bold text-slate-600 text-center">
            Comida y Actividades
        </h2>

         {activities.length === 0? <p className="text-center my-2"> No has agregado nada aun...</p>: 
         
         
         activities.map(activity => (
            <div key= {activity.name} className="px-5 py-10 bg-red-100 mt-5 flex justify-between">

                <div className="space-y-2 relative">
                    <p className={`absolute -top-8 -left-5 px-10 py-2 text-slate-800 uppercase font-bold ${activity.category === 1 ? 'bg-green-200' : 'bg-yellow-300' }`}>

                       {categoryName(+activity.category)}
                    </p>
                    <p className="text-2xl font-bold pt-5 text-slate-600"> {activity.name}</p>
                    <p className="font-black text-4xl text-red-300"> {activity.calories} {''}
                        <span> 
                           Calorias
                        </span>
                    </p>
                </div>
                <div className="flex gap-5 items-center">
                    <button
                    onClick={() => dispatch({type: "set-activeName", payload: {Name: activity.name}})}
                    >
                        <PencilSquareIcon
                        className="h-8 w-8 text-slate-600"/> 
                    </button>

                    <button
                    onClick={() => dispatch({type: "delate-activity", payload: {Name: activity.name}})}
                    >
                        <XCircleIcon
                        className="h-8 w-8 text-slate-600"/> 
                    </button>

                </div>
            </div>
         ))}
        </>
    )
}