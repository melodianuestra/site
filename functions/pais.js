// Devuelve el país del visitante (detectado por Cloudflare) para mostrar el precio correcto.
export function onRequest({ request }) {
  const c = (request.cf && request.cf.country) || request.headers.get('cf-ipcountry') || '';
  return new Response(JSON.stringify({ c }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
