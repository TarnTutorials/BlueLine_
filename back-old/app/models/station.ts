import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Station extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string
}