import React, {useRef, useState, useEffect, useContext } from 'react';
import './localmap.css'
import stairsIcon from '../../assets/icons/stairs.svg';
import escalatorIcon from '../../assets/icons/escalator.svg';
import elevatorIcon from '../../assets/icons/elevator.svg'
import pathFind  from 'http://localhost:5173/pathfinding/main.js'
import { GlobalState } from '../../context/GlobalState'

const iconMap = {
    stairs: stairsIcon,
    escalator: escalatorIcon,
    elevator: elevatorIcon
};

export default function Localmap() {
    const [display, setDisplay] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [floors, setFloors] = useState(0);
    const [nodeList, setNodeList] = useState(null)
    const [dragPos, setDragPos] = useState({ top: 0, left: 0 });
    const [dragOffset, setDragOffSet] = useState({ x: 0, y: 0 });
    const [activeFloor, setActiveFloor] = useState(0); // State to manage the active floor
    const dragMain = useRef(null);
    const { gState, stage , setStage, setArriNode, setDepNode} = useContext(GlobalState);

    //activate when we have both endpoints:
    //

    function traverse(_arr) {
        return _arr.flatMap((point, i) => {
            if (point.next) {
                const nextNode = nodeList.nodes.find(node => node.node_name === point.next)//plot das point.
                if (nextNode) {
                    return (
                        <line
                            key={`${point.node_name}-${nextNode.node_name}`}
                            x1={point.x}
                            y1={point.y}
                            x2={nextNode.x}//endpoint X
                            y2={nextNode.y}//endpoint Y
                            stroke="blue"
                            strokeWidth="2"
                        />
                    );
                }
            }
            return null; //dead-end reached
        });
    }

    async function fetchLocalMap(_route) {
        const url = _route;
        try {
            const res = await fetch(url);
            if (!res.ok) {
                throw new Error(`Response status: ${res.status}`);
            }
            const json = await res.json();
            console.log(json);
            setDisplay(json);
            setFloors(json.planes.length);
            capturePlane(json);
        } catch (error) {
            console.warn(error.message);
        }
    }

    async function fetchNodes(_route){
        const url = _route;
        try {
            const res = await fetch(url);
            if (!res.ok) {
                throw new Error(`Response status: ${res.status}`);
            }
            const json = await res.json();
            setNodeList(json);
            distribNodes(json);
        } catch (error) {
            console.warn(error.message);
        }
    }

    useEffect(() => {
        fetchLocalMap("http://localhost:5173/data/gangnam/gangnam.json");
        fetchNodes("http://localhost:5173/data/gangnam/node.json");
        if (dragMain.current) {
            const rect = dragMain.current.getBoundingClientRect();
            origin = [rect.top, rect.left];
        }
    }, []);

    useEffect(() => {
        const handleMouseMove = (event) => {
            if (dragActive) {
                const rect = dragMain.current.getBoundingClientRect();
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
        setDragOffSet({
            x: event.clientX - rect1.left,
            y: event.clientY - rect1.top
        });
    };

    function capturePlane(_json) {
        _json.planes.forEach((plane) => {
            console.log(plane.coords);
        });
    }

    let xs1;
    let xs2;

    
    const SvgMap = ({ coords, planeID, style }) => {
        const { stage, setStage, setDepNode, setArriNode, depNode, arriNode } = useContext(GlobalState);
        const points = parseCoordinates(coords);
        const polygonPoints = createPolygon(points);
        
        // Filter nodes for the current plane
        const nodesForPlane = nodeList?.nodes.filter(node => node.plane_name === planeID);
        
        // Manually add nodes for the first plane (B1)
        const manualNodes = planeID === 'B1' ? [
            { x: points[0][0], y: points[0][1], type: 'manual', node_name: 'manual1' }, // Top-left
            { x: points[1][0], y: points[1][1], type: 'manual', node_name: 'manual2' }, // Top-right
            { x: points[2][0], y: points[2][1], type: 'manual', node_name: 'manual3' }, // Bottom-right
            { x: points[3][0], y: points[3][1], type: 'manual', node_name: 'manual4' }  // Bottom-left
        ] : [];
        
        const combinedNodes = [...(nodesForPlane || []), ...manualNodes];
        
        // Create a ref array to hold circle element refs
        const circleRefs = useRef([]);
        
        useEffect(() => {
            // Add event listeners to each circle
            circleRefs.current.forEach((circle, index) => {
                if (circle) {
                    const handleMouseDown = () => {
                        if (stage === 2) {
                            alert("STAGE 2");
                            const x = circle.cx.baseVal.value;
                            const y = circle.cy.baseVal.value;
                            setDepNode({ x, y });
                            xs1 = depNode; // Use depNode as xs1
                            setStage(3);
                        } else if (stage === 3) {
                            alert("STAGE 3");
                            const x = circle.cx.baseVal.value;
                            const y = circle.cy.baseVal.value;
                            setArriNode({ x, y });
                            
                            xs2 = arriNode; // Use arriNode as xs2

                            traverse(pathFind(xs1, xs2));
                            alert("Traversed.")

                        }
                    };
                    circle.addEventListener('mousedown', handleMouseDown);
                    return () => {
                        circle.removeEventListener('mousedown', handleMouseDown);
                    };
                }
            });
        }, [combinedNodes, stage, depNode, arriNode]); // Re-run effect when combinedNodes, stage, depNode, or arriNode change
        
        return (
            <svg width="1500" height="1500" xmlns="http://www.w3.org/2000/svg" style={style}>
                {/* Render the polygon */}
                <polygon points={polygonPoints} fill="none" stroke="black" strokeWidth="2" />
        
                {/* Render circles and conditional SVGs for each node in the current plane */}
                {combinedNodes.map((node, idx) => (
                    <g key={idx}>
                        <circle
                            ref={el => circleRefs.current[idx] = el}
                            cx={node.x}
                            cy={node.y}
                            r="10"  // Increase the radius
                            fill={node.type === 'manual' ? 'red' : 'blue'}  // Red color for manual nodes
                            style={{ cursor: 'pointer', pointerEvents: 'all' }}
                        />
                        {node.type !== 'intersection' && (
                            <image
                                href={iconMap[node.type]}
                                x={node.x - 10}
                                y={node.y - 10}
                                width="15"
                                height="15"
                            />
                        )}
                    </g>
                ))}
            </svg>
        );
    };

    function parseCoordinates(coords) {
        if (!coords || typeof coords !== 'string') {
            console.error('Invalid coordinates:', coords);
            return [];
        }

        return coords.split(' ').map(coord => {
            const [x, y] = coord.split(',').map(Number);
            return [x, y];
        }).filter(point => !isNaN(point[0]) && !isNaN(point[1]));
    }

    const createPolygon = (points) => {
        return points.map(point => point.join(",")).join(" ");
    }

    const handleFloorChange = (index) => {
        setActiveFloor(index)
        setDragPos({ top: 0, left: 0 })
        if (dragMain.current) {
            dragMain.current.style.top = '0px'
            dragMain.current.style.left = '0px'
        }
    }

    const distribNodes = (_json) => {

    }

    return (
        <>
            <div id="map-cont" ref={dragMain} onMouseDown={handleMouseDown} style={{ cursor: 'move' }}>
                {display && display.planes && display.planes.length > 0 && (
                    <>
                    {display.planes.map((plane, index) => (
                        plane && plane.coords ? ( // Check if plane and plane.coords are valid
                            <div key={index} className="svg-container" style={{ display: index === activeFloor ? 'block' : 'none' }}>
                                <SvgMap coords={plane.coords} planeID={plane.name} />
                            </div>
                        ) : null // Render nothing if plane or plane.coords is not valid
                    ))}
                    </>
                )}
            </div>

            <div>
                {display && nodeList && nodeList.nodes && display.planes && display.planes.map((plane, index) => (
                    <button className="map-change-floor" key={index} onClick={() => handleFloorChange(index)}>
                        {plane.level}
                    </button>
                ))}
            </div>
        </>
    );
}
