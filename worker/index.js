// Cloudflare Worker that runs before the static site is served.
// It sends every visitor to one official address, https://magar-sudip.com.np,
// with a permanent (301) redirect, so search engines index a single version of the site.
const CANONICAL_HOST = 'magar-sudip.com.np'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1'

    if (!isLocal && (url.protocol === 'http:' || url.hostname === `www.${CANONICAL_HOST}`)) {
      url.protocol = 'https:'
      url.hostname = CANONICAL_HOST
      return Response.redirect(url.toString(), 301)
    }

    return env.ASSETS.fetch(request)
  },
}
