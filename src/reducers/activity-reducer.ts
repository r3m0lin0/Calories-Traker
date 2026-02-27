import type {Activity} from '../types'


export type ActivityActions =
    {type: 'save-activity', payload: {newActivity: Activity};} |    
    {type: 'set-activeName', payload: {Name: Activity ['name']}} | 
    {type: 'delate-activity', payload: {Name: Activity ['name']}} | 
    {type: 'restart-app'}

export type ActivityState = {
    activities: Activity[]
    activeName: Activity ['name']
}

const localStorageActivities = () : Activity [] => {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : []
}

export const initialState : ActivityState ={
   activities: localStorageActivities(),
   activeName: ''
}

export const activityReducer = (
    state: ActivityState,
    action: ActivityActions
) => {
    if(action.type === 'save-activity'){
        let  updatedActivities : Activity[] = []
        if(state.activeName){
         updatedActivities = state.activities.map ( activity => activity.name === state.activeName ? action.payload.newActivity : activity )

       }else{
           updatedActivities = [...state.activities, action.payload.newActivity]
       }
       return {
                ...state,
               activities: updatedActivities,
               activeName: '' 
            }
        
    }
    if (action.type === 'set-activeName') {
        return {
            ...state, 
            activeName: action.payload.Name
        }
    }
    if (action.type === 'delate-activity'){
        return {
            ...state,
            activities: state.activities.filter( activity => activity.name !== action.payload.Name)

        }
    }

    if (action.type === 'restart-app') {
        return { 
            activities: [],
            activeName: ''
        }
    }
        

    return state
}     

