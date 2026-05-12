// TODO (Phase 4): Implement TikTok Content Posting API syndication
// Requires: TikTok for Developers app + Content Posting API approval
// Access token stored encrypted in Supabase

export interface TikTokVideoPayload {
  videoUrl: string;
  title: string;
  description: string;
}

export async function publishToTikTok(_payload: TikTokVideoPayload): Promise<void> {
  throw new Error("TikTok syndication is not yet implemented. Awaiting API approval.");
}
