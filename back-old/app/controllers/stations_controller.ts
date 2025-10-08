import type { HttpContext } from '@adonisjs/core/http'
import Plane from '../models/plane.js'
import Station from '../models/station.js'
// import Node from '../models/node.js'

export default class StationsController {
  async getStationbyId({ params }: HttpContext) {
    return params.id
  }

  async planes({ request }: HttpContext) {
    let { name, planes, nodes } = request.body()

    let station = await Station.findBy('name', name)
    if (station == null) {
      station = await Station.create({ name });
    }

    console.log("STATION:", station?.$original.id)

    planes = planes.map((p: any) => ({
      // station: station?.id,
      name: p.name,
      level: p.level,
      coordinates: p.coords
    }))

    // await Plane.createMany(planes)

    // await Plane.createMany(JSON.parse(planes))
    // await Node.createMany(JSON.parse(nodes))
  }

  // async nodes({ request }: HttpContext) {
  //   let { nodes } = request.body()

  //   nodes = nodes.map((n: any) => ({
  //     node_name
  //     station_name
  //     plane_name
  //     x
  //     y
  //     type
  //     neighbors
  //   }))

  //   await Plane.createMany(nodes)

  //   // await Plane.createMany(JSON.parse(planes))
  //   // await Node.createMany(JSON.parse(nodes))
  // }
}