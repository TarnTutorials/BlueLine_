import { BaseModel, column, hasOne } from '@adonisjs/lucid/orm'
import Station from './station.js'
import type { HasOne } from '@adonisjs/lucid/types/relations'

export default class Plane extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @hasOne(() => Station)
  declare station: HasOne<typeof Station>

  @column()
  declare level: string

  @column()
  declare name: string

  @column()
  declare coordinates: string

  @column() 
  declare background: string
}