/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import StationsController from '../app/controllers/stations_controller.js'

router.group(() => {
  router.group(() => {
    router.get('/', async () => {
      return {
        hello: 'world',
      }
    })

    router.get('/:id', [StationsController, 'getStationbyId'])
    router.post('planes/', [StationsController, 'planes'])

    router.get('/ping', async () => {
      return "pong"
    })

    router.get('/:provider/redirect', ({ ally, params }) => {
      const driverInstance = ally.use(params.provider).redirect()
    }).where('provider', /kakao/)

    router.get('/:provider/callback', async ({ ally, params }) => {
      const gh = ally.use(params.provider)

      /** User has denied access by canceling the login flow */
      if (gh.accessDenied()) {
        return 'You have cancelled the login process'
      }

      /** OAuth state verification failed. This happens when the CSRF cookie gets expired. */
      if (gh.stateMisMatch()) {
        return 'We are unable to verify the request. Please try again'
      }

      /** Provider responded with some error */
      if (gh.hasError()) {
        return gh.getError()
      }

      /** Access user info */
      const user = await gh.user()
      console.log("USER:", user)
      return user
    })

  }).prefix('v1')
}).prefix('api')
