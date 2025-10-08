import { Oauth2Driver, RedirectRequest } from '@adonisjs/ally'
import type { HttpContext } from '@adonisjs/core/http'
import type { HttpClient } from '@poppinss/oauth-client'
import type { AllyDriverContract, AllyUserContract, ApiRequestContract } from '@adonisjs/ally/types'

/**
 *
 * Access token returned by your driver implementation. An access
 * token must have "token" and "type" properties and you may
 * define additional properties (if needed)
 */
export type KakaoAccessToken = {
    token: string
    type: 'bearer'
}

/**
 * Scopes accepted by the driver implementation.
 */
export type KakaoScopes = string

/**
 * The configuration accepted by the driver implementation.
 */
export type KakaoConfig = {
    clientId: string
    clientSecret: string
    callbackUrl: string
    authorizeUrl?: string
    accessTokenUrl?: string
    userInfoUrl?: string
}

/**
 * Driver implementation. It is mostly configuration driven except the API call
 * to get user info.
 */
export class Kakao
    extends Oauth2Driver<KakaoAccessToken, KakaoScopes>
    implements AllyDriverContract<KakaoAccessToken, KakaoScopes>
{
    /**
     * The URL for the redirect request. The user will be redirected on this page
     * to authorize the request.
     *
     * Do not define query strings in this URL.
     */
    protected authorizeUrl = 'https://kauth.kakao.com/oauth/authorize'

    /**
     * The URL to hit to exchange the authorization code for the access token
     *
     * Do not define query strings in this URL.
     */
    protected accessTokenUrl = 'https://kauth.kakao.com/oauth/token'

    /**
     * The URL to hit to get the user details
     *
     * Do not define query strings in this URL.
     */
    protected userInfoUrl = 'https://kapi.kakao.com/v2/user/me'

    /**
     * The param name for the authorization code. Read the documentation of your oauth
     * provider and update the param name to match the query string field name in
     * which the oauth provider sends the authorization_code post redirect.
     */
    protected codeParamName = 'code'

    /**
     * The param name for the error. Read the documentation of your oauth provider and update
     * the param name to match the query string field name in which the oauth provider sends
     * the error post redirect
     */
    protected errorParamName = 'error'

    /**
     * Cookie name for storing the CSRF token. Make sure it is always unique. So a better
     * approach is to prefix the oauth provider name to `oauth_state` value. For example:
     * For example: "facebook_oauth_state"
     */
    protected stateCookieName = 'kakao_oauth_state'

    /**
     * Parameter name to be used for sending and receiving the state from.
     * Read the documentation of your oauth provider and update the param
     * name to match the query string used by the provider for exchanging
     * the state.
     */
    protected stateParamName = 'state'

    /**
     * Parameter name for sending the scopes to the oauth provider.
     */
    protected scopeParamName = 'scope'

    /**
     * The separator indentifier for defining multiple scopes
     */
    protected scopesSeparator = ' '

    constructor(
        ctx: HttpContext,
        public config: KakaoConfig
    ) {
        super(ctx, config)

        /**
         * Extremely important to call the following method to clear the
         * state set by the redirect request.
         *
         * DO NOT REMOVE THE FOLLOWING LINE
         */
        this.loadState()
    }

    /**
     * Optionally configure the authorization redirect request. The actual request
     * is made by the base implementation of "Oauth2" driver and this is a
     * hook to pre-configure the request.
     */
    protected configureRedirectRequest(request: RedirectRequest<KakaoScopes>) {
        request.param('response_type', 'code')
        // request.param('redirect_uri', 'https://blueline.whatisgrok.com/api/v1/kakao/callback')
    }

    /**
     * Optionally configure the access token request. The actual request is made by
     * the base implementation of "Oauth2" driver and this is a hook to pre-configure
     * the request
     */
    // protected configureAccessTokenRequest(request: ApiRequest) {}

    /**
     * Update the implementation to tell if the error received during redirect
     * means "ACCESS DENIED".
     */
    accessDenied() {
        return this.ctx.request.input('error') === 'user_denied'
    }

    protected getAuthenticatedRequest(url: string, token: string): HttpClient {
        const request = this.httpClient(url)
        request.header('Authorization', `Bearer ${token}`)
        request.header('Accept', 'application/json')
        request.parseAs('json')
        return request
    }

    protected async getUserInfo(token: string, callback?: (request: ApiRequestContract) => void) {
        const request = this.getAuthenticatedRequest(this.config.userInfoUrl || this.userInfoUrl, token)
        if (typeof callback === 'function') {
            callback(request)
        }

        const body = await request.get()
        console.log("BODY:", body)
        return {
            id: body.id,
            name: body.kakao_account.name ?? '',
            nickName: body.kakao_account.profile.nickname ?? '',
            avatarUrl: body.kakao_account.profile.profile_image_url ?? '',
            email: body.kakao_account.email ?? '', // May not always be there (requires email scope)
            emailVerificationState: body.kakao_account.is_email_verified ? ('verified' as const) : ('unverified' as const),
            original: body,
        }
    }

    /**
     * Get the user details by query the provider API. This method must return
     * the access token and the user details both. Checkout the google
     * implementation for same.
     *
     * https://github.com/adonisjs/ally/blob/develop/src/Drivers/Google/index.ts#L191-L199
     */
    async user(callback?: (request: ApiRequestContract) => void): Promise<AllyUserContract<KakaoAccessToken>> {
        const token = await this.accessToken(callback)
        const user = await this.getUserInfo(token.token, callback)

        return {
            ...user,
            token,
        }
    }

    async userFromToken(token: string, callback?: (request: ApiRequestContract) => void): Promise<AllyUserContract<{ token: string; type: 'bearer' }>> {
        const user = await this.getUserInfo(token, callback)

        return {
            ...user,
            token: { token, type: 'bearer' as const },
        }
    }
}

/**
 * The factory function to reference the driver implementation
 * inside the "config/ally.ts" file.
 */
export function KakaoService(config: KakaoConfig): (ctx: HttpContext) => Kakao {
    return (ctx) => new Kakao(ctx, config)
}