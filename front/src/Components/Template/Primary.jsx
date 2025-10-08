import React, { useState, useContext, useEffect} from 'react'
import './primary.css'
import { GlobalState } from '../../context/GlobalState'
import Header from '../Header/Header'
import Overmap from '../Overmap/Overmap'
import Localmap from '../Localmap/Localmap'
import Transcript from '../Transcript/Transcript'
import LoadingScreen from './Loading'
import TravelMode from './TravelMode'


export default function Primary(){

    const {stateArr, stage, gState, setGState} = useContext(GlobalState)
    const [loadingScr, setLoadingScr] = useState(true)
    const [fadeOut, setFadeOut] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setFadeOut(true); 
            const removeTimer = setTimeout(() => {
                setGState(stateArr[0]); 
            }, 700); 
            return () => clearTimeout(removeTimer);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (

        <div id="main-bg">
            <div className="deco-line-top"></div>
            {gState === stateArr[0] && <Header />}
            {gState === stateArr[2] && <TravelMode />}
            {gState === stateArr[0] && (stage === 0 || stage === 1) ? <Overmap /> : <Localmap />}
            {gState === stateArr[3] && <LoadingScreen fadeProp={fadeOut}/>}
            <Transcript fadeProp={fadeOut}/>
            <div className="deco-line-bot"></div>
        </div>

    )
}