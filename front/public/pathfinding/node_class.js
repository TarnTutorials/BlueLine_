export class Node {
  constructor(id, x, y, type, relations, station, level, layer) {
    this.id = id;
    this.x = x;
    this.y = y;
    this.type = type;
    this.relations = relations;
    this.station = station;
    this.level = level;
    this.layer = layer;
  }
}

// PathNode class extending Node
export class PathNode extends Node {
  constructor(id, x, y, type, relations, station, level, layer) {
    super(id, x, y, type, relations, station, level, layer); // Call the parent class constructor
    this.g = 0; // Cost from start node
    this.h = 0; // Heuristic cost to goal node
    this.f = 0; // Total cost (g + h)
  }
}