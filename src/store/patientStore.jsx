import React, {createContext, useContext, useReducer} from 'react'


const PatientsContext = createContext()


const initialState = {
patients: [], // {id,name,age,details,priority,doctorId,status,medicines,printed}
doctors: [
{id: 'd1', name: 'Dr. A'},
{id: 'd2', name: 'Dr. B'},
{id: 'd3', name: 'Dr. C'}
]
}


function reducer(state, action){
switch(action.type){
case 'ADD_PATIENT':{
const p = {...action.payload, id: 'p'+Date.now(), status: 'pending', medicines: [], printed:false}
return {...state, patients:[...state.patients, p]}
}
case 'UPDATE_PATIENT':{
const patients = state.patients.map(pt => pt.id === action.payload.id ? {...pt, ...action.payload} : pt)
return {...state, patients}
}
case 'REMOVE_PATIENT':{
const patients = state.patients.filter(pt => pt.id !== action.payload.id)
return {...state, patients}
}
default:
return state
}
}


export function PatientsProvider({children}){
const [state, dispatch] = useReducer(reducer, initialState)
const value = {state, dispatch}
return <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>
}


// eslint-disable-next-line react-refresh/only-export-components
export function usePatients(){
const ctx = useContext(PatientsContext)
if(!ctx) throw new Error('usePatients must be used inside provider')
return ctx
}