import { Router } from 'express'
import {
  rootController,
  pingPongController,
  addPlanes,
  getPlanes,
  addNodes
} from '../../controllers/RootController'

export const rootRouter = Router()

rootRouter.get('/', rootController)  // Not in OpenAPI yml - validator may prevent access
rootRouter.get('/ping', pingPongController)  // Not in OpenAPI yml - validator may prevent access

rootRouter.post('/planes', addPlanes)
rootRouter.get('/planes', getPlanes)

rootRouter.post('/nodes', addNodes)
