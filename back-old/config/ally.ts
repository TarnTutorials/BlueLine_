import env from '#start/env'
import { defineConfig } from '@adonisjs/ally'
import { KakaoService } from '../auth/KakaoAuth.js'


const allyConfig = defineConfig({
  kakao: KakaoService({
    clientId: env.get('KAKAO_CLIENT_ID'),
    clientSecret: env.get('KAKAO_CLIENT_SECRET'),
    callbackUrl: env.get('KAKAO_CALLBACK_URI') ?? '',
  }),
})

export default allyConfig

declare module '@adonisjs/ally/types' {
  interface SocialProviders extends InferSocialProviders<typeof allyConfig> { }
}