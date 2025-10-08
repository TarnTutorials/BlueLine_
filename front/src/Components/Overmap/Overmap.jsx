import React, { useRef, useState, useEffect, useContext, useLayoutEffect } from 'react'
import { GlobalState } from '../../context/GlobalState'
import './Overmap.css'
import '../maps.css'
import { ReactComponent as Stations }  from '../../assets/line2.svg'


export default function Overmap(){
    //const [pin, setPin] = useState(null)
    const svgRef = useRef(null)
    const dragMain = useRef(null)
    const {stations, arriSta, depSta, setArriSta, setDepSta, stage, setStage} = useContext(GlobalState)
    const [zoomLevel, setZoomLevel] = useState(100)
    const [dragActive, setDragActive] = useState(false) 
    const [dragPos, setDragPos] = useState({ top: 0, left: 0})
    const [dragOffset, setDragOffSet] = useState({x: 0, y: 0})
    let origin = [0, 0]

    useLayoutEffect(() => {
        const svgElement = svgRef.current.firstElementChild;
        if (svgElement != undefined) {
            
            linkSvg('svGangnam', svgElement)
            //linkSvg('svJamsil', svgElement)
        } 
        if (dragMain.current) {
            const rect = dragMain.current.getBoundingClientRect()
            origin = [rect.top, rect.left]
        }
    }, []); 

    

    function linkSvg(_id, _ref){ //purpose is to get the svg "node" from the svg itself through ref, and store it in the context-based obj stations for later use
        const currSta = _ref.querySelector(`[data-id="${_id}"]`)
        const svgCoord = currSta.getAttribute('d')
        const regMatch = svgCoord.match(/M([0-9.\- ]+)a/)
        const fullCoord = regMatch[1].trim().split(" ")
        stations[_id] = fullCoord
        currSta.addEventListener("click", () => {fetchLocation(stations[_id], _ref)})
        console.log("station coord: ", stations[_id])
        console.log("ID: ", _id)
    }

    function fetchLocation(_id, _ref){
        //TBA 
        if (stage===0){
            console.log("REF? ", _id)
            //TBA add the pin svg directly to the map.
            setDepSta("Gangnam Sta.")
            setStage(1)
        } else if (stage===1){
            //set up arrival

            setArriSta("Gangnam Sta.")
            setStage(2)
        }
    }

    //obsolete?
    function createPin(_dest, _id){
        if (_dest === "departure"){
            setDepSta(_id)
        } else {
            setArriSta(_id)
        }
    }
    
    useEffect(() => { 
          const handleMouseMove = (event) => {
              if (dragActive) {
                  const rect = dragMain.current.getBoundingClientRect()
                  setDragPos({
                  top: event.clientY - dragOffset.y,
                  left: event.clientX - dragOffset.x
                  });
                  dragMain.current.style.top = `${event.clientY - dragOffset.y}px`;
                  dragMain.current.style.left = `${event.clientX - dragOffset.x}px`;
              }
          };
          
          const handleMouseUp = () => {
            setDragActive(false);
          };
              
          document.addEventListener('mousemove', handleMouseMove);
          document.addEventListener('mouseup', handleMouseUp);

          return () => { 
          document.removeEventListener('mousemove', handleMouseMove);
          document.removeEventListener('mouseup', handleMouseUp);
          };
    }, [dragActive, dragOffset]); 

    const handleMouseDown = (event) => {

        event.preventDefault();
        setDragActive(true);
        
        const rect1 = dragMain.current.getBoundingClientRect();
        console.log('SVG Bounding Client Rect:', rect1);
        setDragOffSet({
            x: event.clientX - rect1.left ,
            y: event.clientY - rect1.top 
            
        });

    };
    

    return (
        <>  

            <div id="map-cont" ref={dragMain} onMouseDown={handleMouseDown} style={{cursor: 'move'}}>
                <div id="svg-cont" ref={svgRef}><Stations style={{width: `${zoomLevel}%`}}/></div>
            </div>
            <button className="map-zoom" onClick={() => setZoomLevel(prev => Math.min(prev + 10, 100))}></button>
            <button className="map-zoom" onClick={() => setZoomLevel(prev => Math.max(prev - 10, 50))}></button>
            <button className="map-refocus"></button>
            
        </>
    )
}