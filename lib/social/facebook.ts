// TODO (Phase 4): Implement Facebook Page post syndication
// Requires: Meta Developer app + app review for pages_manage_posts scope
// Long-lived page access token stored encrypted in Supabase

export interface FacebookPostPayload {
  message: string;
  link?: string;
}

export async function publishToFacebook(_payload: FacebookPostPayload): Promise<void> {
  throw new Error("Facebook syndication is not yet implemented. Awaiting app review approval.");
}
