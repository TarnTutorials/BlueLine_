import { type Request, type Response } from 'express'
import { AppDataSource } from '../data-source'
import { Station } from '../entity/Station'
import { Plane } from '../entity/Plane'
import { Node, NodeTypeEnum } from '../entity/Node'

import type { components } from '../../../api/blueline_api'
type APIPlane = components['schemas']['Plane']
type APINode = components['schemas']['Node']
type APINodeTypeEnum = components['schemas']['NodeTypeEnum']

export const rootController = (req: Request, res: Response): void => {
  res.status(200).json({ code: 200, message: 'Hello BlueLine!' })
}

export const pingPongController = (req: Request, res: Response): void => {
  console.log('PINGED')
  res.status(200).json({ code: 200, message: 'pong' })
}


export const getPlanes = async (req: Request, res: Response): Promise<void> => {
  const planeRepo = AppDataSource.getRepository(Plane)
  const planes = await planeRepo.find({
    relations: {
      station: true,
    }
  })

  res.json(planes);
}

export const addPlanes = async (req: Request, res: Response): Promise<void> => {
  const stationRepo = AppDataSource.getRepository(Station)
  let station = await stationRepo.findOne({
    where: {
      name: req.body.name
    }
  })
  if (station == null) {
    station = new Station()
    station.name = req.body.name.trim()
    await stationRepo.save(station)
  }

  const planeRepo = AppDataSource.getRepository(Plane)
  req.body.planes.forEach(async (p: APIPlane) => {
    const newPlane = new Plane()
    newPlane.station = station!
    newPlane.name = p.name!
    newPlane.level = p.level!
    newPlane.coordinates = p.coords!

    await planeRepo.save(newPlane)
  })

  res.status(200).json({ code: 200, message: 'OK' })
}

export const addNodes = async (req: Request, res: Response): Promise<void> => {
  const stationRepo = AppDataSource.getRepository(Station)
  let station = await stationRepo.findOne({
    where: {
      name: req.body.name
    }
  })
  if (station == null) {
    station = new Station()
    station.name = req.body.name.trim()
    await stationRepo.save(station)
  }

  const nodeRepo = AppDataSource.getRepository(Node)
  const planeRepo = AppDataSource.getRepository(Plane)

  // req.body.nodes.forEach(async (p: APINode) => {
  for await (const p of req.body.nodes) {
    let plane = await planeRepo.findOne({
      where: {
        name: p.plane_name
      }
    })
    if (plane == null) {
      throw new Error(`Plane ${p.plane_name} does not exist`)
    }

    const newNode = new Node()
    newNode.name = p.node_name!
    newNode.station = station!
    newNode.plane = plane!
    newNode.x = p.x ?? ''
    newNode.y = p.y ?? ''
    newNode.type = p.type as NodeTypeEnum
    newNode.neighbors = []

    console.log("SAVING:", newNode)
    await nodeRepo.save(newNode)
    req.body.nodeObj = newNode
  }

  // req.body.nodes.forEach(async (p: APINode) => {
  for await (const p of req.body.nodes) {
    if (Array.isArray(p.neighbors)) {
      (p as APINode).neighbors?.forEach(async (n) => {
        if (n != null && n != '') {
          const node = await nodeRepo.findOne({
            where: { name: n }
          })
          if (node != null) {
            req.body.newNode.neighbors?.push(node)
          }
        }
      })

      console.log("NEIGHBORS:", req.body.newNode)
      await nodeRepo.save(req.body.newNode)
    }
  }

  res.status(200).json({ code: 200, message: 'OK' })
}

