import { DataSource, type LoggerOptions } from 'typeorm'

// The explicit dotenv import is needed for running typeorm from the CLI
import * as dotenv from 'dotenv'
dotenv.config()

const { DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_DATABASE, DB_SYNC, DB_LOGGING } = process.env

export const AppDataSource = new DataSource({
  type: 'mariadb',
  host: DB_HOST,
  port: parseInt(DB_PORT ?? '3306'),
  username: DB_USERNAME,
  password: DB_PASSWORD,
  database: DB_DATABASE,
  timezone: "Z",
  synchronize: DB_SYNC === 'true',
  logging: DB_LOGGING?.split(',') as LoggerOptions ?? true,
  entities: ['build/entity/**/*.js', 'src/entity/**/*.ts'],
  // entities: ['build/entity/**/*.js'], // When running scripts without framework. Remember to rebuild!
  migrations: ['build/migrations/**/*.js'], // Run migrations only with build data.
  subscribers: []
})
