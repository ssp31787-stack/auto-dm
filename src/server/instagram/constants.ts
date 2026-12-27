import "server-only";

/**
 * Instagram API with Unified Login endpoints (Facebook Login for Business + config_id).
 * Graph calls go to graph.facebook.com with a Business Integration System User access token.
 */
export const GRAPH_API_VERSION = "v27.0";
export const GRAPH_HOST = "https://graph.facebook.com";
export const GRAPH_BASE_URL = `${GRAPH_HOST}/${GRAPH_API_VERSION}`;

/** Unified Login authorization dialog (user-facing). Permissions come from the configuration. */
export const IG_AUTHORIZE_URL = "https://www.facebook.com/dialog/oauth";
/** Code -> Business Integration System User access token exchange. */
export const IG_TOKEN_URL = `${GRAPH_BASE_URL}/oauth/access_token`;

export const IG_SCOPES = [
  "instagram_basic",
  "instagram_manage_comments",
  "instagram_manage_messages",
] as const;

/** Meta limit for Private Reply / DM text. */
export const DM_MAX_CHARS = 1000;
/** Button template `text` limit (Messenger Platform templates). */
export const BUTTON_TEMPLATE_TEXT_MAX = 640;
/** Button title limit. */
export const BUTTON_TITLE_MAX = 20;
/** Instagram caption/comment limit. */
export const COMMENT_MAX_CHARS = 2200;
