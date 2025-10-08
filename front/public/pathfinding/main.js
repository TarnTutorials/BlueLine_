import { PathFinder } from './pathfinder.js';
import { drawPath } from './draw_pathfinder.js';
import { Node, PathNode } from './node_class.js';

export default async function pathFind(_start, _end){
  let userPreferences = [2,3,4]

  const nodes = await getNodes()
  const pathfinder = new PathFinder(nodes, userPreferences)

  let startNode = nodes.get(_start)
  let endNode = nodes.get(_end)
  let finalPath = pathfinder.findPath(startNode, endNode)
  if (finalPath.length < 1)
  {
    console.log("There was no path available to be found based on those preferences")
  }
  else
  {
    return finalPath
  }
}

async function getNodes()
{
  //Selector for the nodes of 2 stations
  const response = await fetch('nodes.json')
  const data = await response.json()
  
  let nodes = new Map();
  data.forEach(nodeData => {
    nodes.set(nodeData.id, new PathNode(id = nodeData.id, x = nodeData.x, y = nodeData.y, type = nodeData.type, relations = nodeData.neighbors));
  });
  return nodes
}