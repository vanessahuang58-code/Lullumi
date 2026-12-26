// The Cloudflare Worker "lullumi-site": shows the app's own not-found page for an
// address with no page, which the storage behind https://lullumi.app can't do.
// It runs for pages only. Past the free plan's daily limit, Cloudflare skips it and serves the
// site without it. It sees addresses after the rewrite rules (cloudflare/publish.js).
//
// A merge doesn't deploy this file: deploy it as a module Worker on the routes
// lullumi.app/* and test.lullumi.app/*, failing open. On both, assets/*, _expo/*
// and fonts/* have a route with no Worker.
const site = {
  async fetch(request) {
    const response = await fetch(request);
    if (response.status !== 404) return response;
    const page = await fetch(new URL('/+not-found.html', request.url)).catch(() => undefined);
    return page?.ok ? new Response(page.body, { status: 404, headers: page.headers }) : response;
  },
};

export default site;
