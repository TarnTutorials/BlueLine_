import { BaseModel, column, hasOne, manyToMany } from '@adonisjs/lucid/orm'
import Station from './station.js'
import Plane from './plane.js'
import type { HasOne, ManyToMany } from '@adonisjs/lucid/types/relations'

export default class Node extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @hasOne(() => Station)
  declare station: HasOne<typeof Station>

  @manyToMany(() => Plane)
  declare plane: ManyToMany<typeof Plane>

  @column()
  declare x: number

  @column()
  declare y: number

  @column()
  declare type: null | 'stairs' | 'elevator' | 'stair lift' | 'intersection' | 'escalator'

  @manyToMany(() => Node)
  declare nodes: ManyToMany<typeof Node>
}