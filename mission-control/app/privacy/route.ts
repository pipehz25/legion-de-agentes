import { PRIVACY_HTML } from "@/lib/paginas/legal";

/** Politica de privacidad publica de la app de OAuth de YouTube (Branding de Google). Sin sesion. */
export function GET() {
  return new Response(PRIVACY_HTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
