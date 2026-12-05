import { healthPayload } from '../health-payload';

export const dynamic = 'force-dynamic';

export async function GET() {
  const payload = healthPayload(process.env.COMMIT_SHA);
  return Response.json(payload);
}
