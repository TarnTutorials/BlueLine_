import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'nodes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('station_id').unsigned().references('id').inTable('stations').onDelete('CASCADE')

      table.integer('x')
      table.integer('y')

      table.enu('type', ['stairs', 'elevator', 'stair lift', 'intersection', 'escalator']).nullable()
    })

    this.schema.createTable('node_node', table => {
      table.increments('id')
      table.integer('node_id').unsigned().references('id').inTable('nodes').onDelete('CASCADE')
      table.integer('related_node_id').unsigned().references('id').inTable('nodes').onDelete('CASCADE')
    })

    this.schema.createTable('node_plane', table => {
      table.increments('id')
      table.integer('node_id').unsigned().references('id').inTable('nodes').onDelete('CASCADE')
      table.integer('plane_id').unsigned().references('id').inTable('planes').onDelete('CASCADE')
    })
  }

  async down() {
    this.schema.dropTable('node_node')
    this.schema.dropTable(this.tableName)
  }
}