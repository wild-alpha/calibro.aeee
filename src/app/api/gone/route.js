export function GET() {
  return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Page removed | Calibro</title><p style="font:16px/1.5 Arial,sans-serif;margin:15vh 8vw">This page has been removed. ' +
    '<a href="/projects">See Calibro\'s projects</a>.</p></html>', {
    status: 410,
    headers: {'Content-Type':'text/html; charset=utf-8', 'X-Robots-Tag':'noindex'}
  });
}
