import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'stations'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('coordinates')
      table.text('coordinates', 'longtext')
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('coordinates')
      table.string('coordinates')
    })
  }
}