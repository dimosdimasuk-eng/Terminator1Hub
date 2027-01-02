export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname.startsWith('/key')) {
    const html = await context.env.ASSETS.fetch(
      new URL('/keydest.html', url.origin)
    );
    return new Response(html.body, {
      headers: { 'content-type': 'text/html; charset=utf-8' }
    });
  }
  return context.next();
}
