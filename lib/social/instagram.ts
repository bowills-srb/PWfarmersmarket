// TODO (Phase 4): Implement Instagram Business post syndication
// Requires: Meta Developer app + app review for instagram_content_publish scope
// Long-lived access token stored encrypted in Supabase

export interface InstagramPostPayload {
  imageUrl: string;
  caption: string;
}

export async function publishToInstagram(_payload: InstagramPostPayload): Promise<void> {
  throw new Error("Instagram syndication is not yet implemented. Awaiting app review approval.");
}
