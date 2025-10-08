import React, {useState, useEffect} from 'react'
import "./loading.css"
import train from '../../assets/anim/train.webp'
import bridge from '../../assets/anim/bridge.webp'
import bgNight from '../../assets/anim/bgNight.webp'
import bgDay from '../../assets/anim/bgDay.webp'

export default function LoadingScreen({ fadeProp }){
    const [localTime, setLocalTime] = useState("day")

    useEffect(()=>{
        const now = new Date();
        if (now.getHours() > 18 || now.getHours() < 6){
            setLocalTime("night")
        } else {
            setLocalTime("day")
        }
    },[])

    return(
        <div id="loading-bg" className={`${fadeProp?'fadeFX':""}`} style={{backgroundImage:`url(${localTime==="day"?bgDay:bgNight})`}}>
            <img className="loading-elem" id="loading-train" src={train} alt="train"></img>
            <img className="loading-elem" id="loading-rail" src={bridge} alt="rails"></img>
        </div>
    )
}