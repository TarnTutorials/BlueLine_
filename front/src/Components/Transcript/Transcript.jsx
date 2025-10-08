import React, { useState, useContext} from 'react'
import { GlobalState } from '../../context/GlobalState'
import './transcript.css'

export default function Transcript({ fadeProp }){
    const { gState, depSta, arriSta, depNode, arriNode, stage, setStage} = useContext(GlobalState)

    /* 
        const arr = ["startStation", "travel", "end"]
        const [gState, setGState] = useState(arr[0])
        const [stage, setStage] = useState(0)
        const [depSta, setDepSta] = useState(null)
        const [arriSta, setArriSta] = useState(null)
        const [depNode, setDepNode] = useState(null)
        const [arriNode, setArriNode] = useState(null)
    */

    const display = {
        0: <StaList selected={depSta}/>,
        1: <StaList selected={arriSta}/>,
        2: <NodeList selected={depNode}/>,
        3: <NodeList selected={arriNode}/>
    }

    return(
        <div id="trans-cont">
            {fadeProp?display[stage]:<p style={{display: "flex", justifyContent: "center", fontSize: "5vmin", color: "white"}}>준비중...</p>}
        </div>
    )
}

function NodeList({selected}){

    return(
        <>
        </>
    )
}

function StaList({selected}){
    return(
        <>
            <ul>
                <li>Gangnam Station<div className="map-circle-line" style={{backgroundColor: "green"}}>2</div><div className="map-circle-line" style={{backgroundColor: "#993333"}}>신</div></li>
                <li>Jamsil Station<div className="map-circle-line" style={{backgroundColor: "green"}}>2</div><div className="map-circle-line" style={{backgroundColor: "#ff0066"}}>8</div></li>
            </ul>
        </>
    )
}