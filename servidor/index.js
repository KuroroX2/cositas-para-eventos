// Entrega video y audio por partes (HTTP Range). Los iPhone lo necesitan para
// reproducirlos y Cloudflare no lo hace por sí solo con archivos estáticos.
// El resto de la web no pasa por aquí (ver run_worker_first en wrangler.jsonc).
export default {
  async fetch(request, env) {
    const range = request.headers.get('Range');
    const headers = new Headers(request.headers);
    headers.delete('Range');
    const asset = await env.ASSETS.fetch(new Request(request, { headers }));
    if (asset.status !== 200) return asset;

    const size = Number(asset.headers.get('Content-Length'));
    const out = new Headers(asset.headers);
    if (!size) return asset;
    out.set('Accept-Ranges', 'bytes');

    const match = /^bytes=(\d*)-(\d*)$/.exec(range || '');
    if (!match || (!match[1] && !match[2]) || !asset.body) {
      return new Response(asset.body, { status: 200, headers: out });
    }

    const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      await asset.body.cancel();
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }

    out.set('Content-Range', `bytes ${start}-${end}/${size}`);
    out.set('Content-Length', String(end - start + 1));
    return new Response(slice(asset.body, start, end), { status: 206, headers: out });
  }
};

function slice(body, start, end) {
  const reader = body.getReader();
  const fixed = new FixedLengthStream(end - start + 1);
  const writer = fixed.writable.getWriter();
  (async () => {
    let pos = 0;
    while (pos <= end) {
      const { done, value } = await reader.read();
      if (done) break;
      const from = Math.max(0, start - pos);
      const to = Math.min(value.length, end + 1 - pos);
      if (from < to) await writer.write(value.subarray(from, to));
      pos += value.length;
    }
    await writer.close();
    await reader.cancel();
  })().catch(() => reader.cancel().catch(() => {}));
  return fixed.readable;
}
