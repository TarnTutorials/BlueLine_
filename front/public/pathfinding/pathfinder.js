export class PathFinder {
  constructor(requiredNodes, userPreferences) {
    this.requiredNodes = requiredNodes
    this.userPreferences = userPreferences
  }

   findPath(startNode, endNode) {
    let closedList = []
    let openList = []
    openList.push(startNode)
    startNode.g = 0;
    startNode.h = this.getDistance(startNode, endNode);
    startNode.f = startNode.g + startNode.h;

    while(openList.length > 0 )
    {
      let currentNode = openList.sort((a, b) => a.f - b.f)[0]
      if(currentNode === endNode)
      {
        return this.getFinal(startNode, endNode)
      }
      openList = openList.filter(node => node !== currentNode)
      closedList.push(currentNode)
      let neighbours = this.getNeighbours(currentNode)
      for(let neighbour of neighbours)
      {
        if(closedList.includes(neighbour))
        {
          continue
        }
        let gScore = currentNode.g - this.getDistance(currentNode, startNode)
        if(!openList.includes(neighbour))
        {
          openList.push(neighbour)
        }
        else if (gScore >= neighbour.g)
        {
          continue
        }

        neighbour.g = gScore
        neighbour.h = this.getDistance(neighbour, endNode)
        neighbour.f = neighbour.g + neighbour.h
        neighbour.previousNode = currentNode
      }
    }
    return []
  }

  getFinal(startNode, endNode)
  {
    let finishedList = []
    let currentNode = endNode

    while (currentNode !== startNode)
    {
      finishedList.push(currentNode)
      currentNode = currentNode.previousNode
    }

    finishedList.push(startNode)
    finishedList.reverse()
    return finishedList
  }

  getDistance(currentNode, neighbourNode)
  {
    return Math.abs(currentNode.x - neighbourNode.x) + Math.abs(currentNode.y - neighbourNode.y)
  }

  getNeighbours(currentNode)
  {
    let neighbours = []

    for (let neighbour of currentNode.relations)
    {
      let node = this.requiredNodes.get(neighbour)
      if(this.userPreferences.includes(node.type))
      {
        continue
      }
      neighbours.push(node)
    }
    return neighbours
  }
}