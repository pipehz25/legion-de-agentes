import { agentAuthorized } from "@/lib/auth";
import { fail, json } from "@/lib/http";
import { isCol, store } from "@/lib/store";

/**
 * Para los agentes: lee una colección entera.
 *   GET /api/agent/cuentas  ->  { docs: [...] }
 * Autorización: «Authorization: Bearer <MC_AGENT_TOKEN>».
 */
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ col: string }> };

export async function GET(req: Request, ctx: Ctx) {
  if (!agentAuthorized(req)) return fail("Token de agente no válido.", 401);
  const { col } = await ctx.params;
  if (!isCol(col)) return fail("No encontrado.", 404);
  try {
    return json({ docs: (await store().all())[col] });
  } catch (e) {
    console.error(e);
    return fail("No se pudo leer.", 500);
  }
}
