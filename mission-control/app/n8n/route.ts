import { currentUser } from "@/lib/auth";
import { N8N_HTML } from "@/lib/paginas/n8n";

export const dynamic = "force-dynamic";

/** Demostración de n8n: solo con sesión iniciada; si no, va al login y vuelve aquí. */
export async function GET(req: Request) {
  if (!(await currentUser())) {
    return Response.redirect(new URL("/login?next=/n8n", req.url), 307);
  }
  return new Response(N8N_HTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
}
