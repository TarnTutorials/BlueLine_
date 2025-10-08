import React, {createContext, useState} from 'react'

const GlobalState = createContext();

const GlobalProvider = ({ children }) => {
    const stateArr = ["startStation", "travel", "end", "loading"]
    const [gState, setGState] = useState(stateArr[3])
    const [stage, setStage] = useState(0)
    const [depSta, setDepSta] = useState(null)
    const [arriSta, setArriSta] = useState(null)
    const [depNode, setDepNode] = useState(null)
    const [arriNode, setArriNode] = useState(null)
    let stations = {}

    return (
        <GlobalState.Provider value={{ stateArr, gState, setGState, stage, setStage, depSta, setDepSta, arriSta, setArriSta, depNode, setDepNode, arriNode, setArriNode, stations}}>
            {children}
        </GlobalState.Provider>
    )
}

export {GlobalState, GlobalProvider}