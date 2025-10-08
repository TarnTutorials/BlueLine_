import React, {useState, useContext} from 'react'
import { GlobalState } from '../../context/GlobalState'
import StartEnd from './Subcomponents/StartEnd'
import NaviHeader from './Subcomponents/NaviHeader'
import './header.css'

export default function Header(){
    const { gState, stage } = useContext(GlobalState)
    
    const headerContent = {
        "startStation" : <StartEnd stage={stage}/>, 
        "travel": <NaviHeader/>, 
        "end": <div></div>
    }

    const headerCont = headerContent[gState] || null;
    //console.log("current headerCont: ", headerCont)

    return(
        <div id="cont-header">
            {headerCont}
        </div>
    )
}