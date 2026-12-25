const TARGET_URL =
  "https://github.com/fullstack-developer-dotnet-csharp-php/open-keyboard/releases/download/windows-v1.3.2/OpenTamilKeyboard-Setup.exe";

export async function onRequest(context) {
  const method = context.request.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const upstream = await fetch(TARGET_URL, {
    method,
    redirect: "follow",
  });

  if (!upstream.ok) {
    return new Response("Upstream error", { status: upstream.status });
  }

  const headers = new Headers();
  headers.set("Content-Type", "application/octet-stream");
  headers.set("Content-Disposition", 'attachment; filename="OpenTamilKeyboard-Setup.exe"');
  const len = upstream.headers.get("Content-Length");
  if (len) headers.set("Content-Length", len);
  const etag = upstream.headers.get("ETag");
  if (etag) headers.set("ETag", etag);
  headers.set("Cache-Control", "public, max-age=3600");

  return new Response(method === "HEAD" ? null : upstream.body, {
    status: 200,
    headers,
  });
}
