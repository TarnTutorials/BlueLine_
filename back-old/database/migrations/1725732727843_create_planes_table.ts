import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'planes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('station_id').unsigned().references('id').inTable('stations').onDelete('CASCADE')
      table.string('level')
      table.string('name')
      table.string('coordinates')
      table.string('background')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}