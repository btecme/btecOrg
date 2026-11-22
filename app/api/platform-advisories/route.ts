import { getPlatformAdvisories } from '@/lib/platform-advisories-server';

// The normalized result is shared in Next's persistent data cache for one hour.
// Keep this route uncached to avoid stacking a second hour of stale ISR output.
export const dynamic = 'force-dynamic';

export async function GET() {
  return Response.json(await getPlatformAdvisories());
}
