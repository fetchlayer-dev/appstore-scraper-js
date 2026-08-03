export type AppStoreEndpoint = 'search' | 'reviews';

export type AppStorePlatform = 'iphone' | 'ipad' | 'mac' | 'appletv' | 'watch' | 'realityDevice';
export type ReviewSort = 'recent' | 'helpful';

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type JsonObject = { [key: string]: JsonValue };

export interface FetchLayerClientOptions {
  apiKey: string;
  baseUrl?: string;
  fetch?: typeof globalThis.fetch;
  userAgent?: string;
  timeoutMs?: number;
}

export interface RequestOptions {
  signal?: AbortSignal;
}

// ---------------------------------------------------------------------------
// Parameter types
// ---------------------------------------------------------------------------

export interface SearchAppsParams {
  query: string;
  country?: string;
  platform?: AppStorePlatform;
  geo?: string;
}

export interface GetReviewsParams {
  appId: string;
  country?: string;
  platforms?: AppStorePlatform[];
  lang?: string;
  geo?: string;
  pages?: number;
  reviewsPerPage?: number;
  sort?: ReviewSort;
}

// ---------------------------------------------------------------------------
// Response types (derived from live API responses)
// ---------------------------------------------------------------------------

/** Common metadata fields present on most responses */
export interface BaseResponse {
  blocked?: boolean;
  blockReason?: string;
  blockedBodyText?: string;
  pageTitle?: string;
  requestedUrl?: string;
  fetchUrl?: string;
  finalUrl?: string;
  responseStatus?: number;
  scrapedAt?: string;
  transport?: string;
}

/** An app as returned by the search endpoint */
export interface AppItem {
  appId?: string;
  name?: string;
  subtitle?: string;
  rating?: number;
  ratingCount?: number;
  ratingCountText?: string;
  screenshots?: string[];
  editorsChoice?: boolean;
  developer?: string;
  category?: string;
  price?: number;
  url?: string;
}

/** Platform-specific review counts in a reviews response */
export interface PlatformReviewBreakdown {
  platform?: string;
  reviews?: number;
  pages?: number;
}

/** A single App Store review */
export interface Review {
  id?: string;
  rating?: number;
  title?: string;
  body?: string;
  author?: string;
  version?: string;
  date?: string;
  helpfulCount?: number;
}

/** Response from searchApps */
export interface SearchAppsResponse {
  query?: string;
  country?: string;
  platform?: string;
  results?: AppItem[];
}

/** Response from getReviews */
export interface GetReviewsResponse {
  appId?: string;
  country?: string;
  reviews?: Review[];
  pagesFetched?: number;
  totalTimeSec?: string;
  platforms?: PlatformReviewBreakdown[];
}
