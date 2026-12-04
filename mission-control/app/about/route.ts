import { ABOUT_HTML } from "@/lib/paginas/legal";

/** Pagina de inicio publica de la app de OAuth de YouTube (Branding de Google). Sin sesion. */
export function GET() {
  return new Response(ABOUT_HTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
