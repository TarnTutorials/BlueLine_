import React, {useState, useContext} from 'react'
import { GlobalState } from '../../../context/GlobalState'
import '../../../styling.css'
import '../header.css'

export default function StartEnd({stage}){

    const { setStage, depSta, arriSta } = useContext(GlobalState)
    
    const location = [depSta, arriSta, "Entrance 1", "Exit 3"]
    const arr = ["Departure", "Arrival", "Start", "End"]

    return (
        <>  
            {arr.map((str, index) => 
            <button 
                key={index} 
                className={`nav-button ${stage === index ? 'nav-highlight' : ''}`}
                onClick={() => setStage(index)}
            >
                {str.toUpperCase()}<p>{location[index]}</p>
            </button>)}
        </>
    )
}