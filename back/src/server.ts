import 'dotenv/config'
import express from 'express'
import type { Request, Response, NextFunction, ErrorRequestHandler } from 'express'
import path from 'path'

import { logit } from './middleware/Logging'
import { AppDataSource } from './data-source'

// Routes
import { rootRouter } from './routes/v1/RootRoutes'
// import { authRouter } from './routes/v1/AuthenticationRoutes'

// Initialize Express
const app = express()
const PORT = process.env.EXPRESS_PORT ?? 3000;

// Wrapping all the Express stuff in an IFEE for dynamic imports w/ await for middleware (OpenApiValidator).
(async () => {
  // All Requests Logging
  if (process.env.LOG_FILE != null) app.use(logit)

  // Proxy information to client ip data (eg. for logging)
  app.set('trust proxy', 'loopback') // specify a single subnet

  // CORS middleware
  const corsWhitelist = [
    'http://localhost:3000',  // dev front
    process.env.HOST_URI
  ]
  const allowCrossDomain = (req: Request, res: Response, next: NextFunction): void => {
    if (req.headers.origin != null && corsWhitelist.includes(req.headers.origin)) {
      res.header('Access-Control-Allow-Origin', req.headers.origin)
      res.header('Access-Control-Allow-Methods', 'GET, PUT, POST, PATCH, DELETE, OPTIONS')
      res.header('Access-Control-Allow-Headers', 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization')
    }
    next()
  }
  app.use(allowCrossDomain)

  // Middlewares
  app.use(express.json({ limit: '200kb' })) // Larger limit for topic imports. (eg. large topic text)
  app.use(express.urlencoded({ extended: true }))
  app.use(express.static(path.join(__dirname, 'public'))) // Static files don't have to have the API path
  // app.use(`${process.env.HOST_PATH}`, express.static(path.join(__dirname, 'public')))

  // OpenAPIValidator
  // if (process.env.VALIDATE_API != null && process.env.VALIDATE_API === 'true') {
  //   const OpenApiValidator = await import('express-openapi-validator');
  //   if (OpenApiValidator != null) {
  //     app.use(
  //       OpenApiValidator.middleware({
  //         apiSpec: path.join(__dirname, '../../api/tooti_api.yml'),
  //         validateRequests: true, // (default)
  //         validateResponses: true // false by default
  //       })
  //     )
  //   }
  // }

  // Routes
  app.use(`${process.env.HOST_PATH}`, rootRouter)
  // app.use(`${process.env.HOST_PATH}/auth`, authRouter)

  // General error handler
  app.use(((err, req, res, next) => {
    console.error("server: err:", err);

    if (err instanceof Error) res.status(400).json({ code: 400, message: err.message })  // Own thrown Errors
    else res.status(err.status || 500).json({ code: 500, message: "ERROR:" + err.message, errors: err.errors })  // Others
  }) as ErrorRequestHandler)

})()

// Initialize data source
AppDataSource.initialize()
  .then(async () => {
    console.log('Data Source has been initialized!')
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} and path ${process.env.HOST_PATH}`)
    })
  })
  .catch((error) => {
    console.log(error)
  })

// Docker stop or restarts use SIGTERM, with a default 10sec timeout for process to respond.
// This is to respond immediately, shortening the restart time.
process.on('SIGINT', () => { console.log("SIGINT: Bye bye!"); process.exit(); })
process.on('SIGTERM', () => { console.log("SIGTERM: Bye bye!"); process.exit(); })
