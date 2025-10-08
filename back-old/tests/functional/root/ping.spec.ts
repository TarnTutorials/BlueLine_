import { test } from '@japa/runner'

test.group('Root ping', () => {
  // test('Ping Connection Test', async ({ client }) => {
  //   const response = await client.get('/api/v1/ping')
  //   response.assertStatus(200)
  //   response.assertTextIncludes("pong")
  // })
  test('Ping Connection Test', async ({ client }) => {
    const response = await client.get('/api/v1/ping')
    response.assertAgainstApiSpec()
  })
})
