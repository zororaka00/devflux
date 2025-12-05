/**
 * Represents a user/author on dev.to
 */
export interface User {
    /** Unique identifier for the user */
    user_id: number;
    /** Username of the user */
    username: string;
    /** Display name of the user */
    name: string;
    /** URL to the user's profile image */
    profile_image: string;
    /** URL to a 90x90 version of the profile image */
    profile_image_90: string;
}

/**
 * Represents an organization on dev.to
 */
export interface Organization {
    /** Name of the organization */
    name: string;
    /** Username/slug of the organization */
    username: string;
    /** URL to the organization's profile image */
    profile_image: string;
    /** URL to a 90x90 version of the profile image */
    profile_image_90: string;
    /** Slug identifier for the organization */
    slug: string;
}

/**
 * Represents a flare tag on an article
 */
export interface FlareTag {
    /** Name of the flare tag */
    name: string;
    /** Background color of the flare tag */
    bg_color_hex: string;
    /** Text color of the flare tag */
    text_color_hex: string;
}

/**
 * Represents a complete article from dev.to
 */
export interface Article {
    /** Type of content (always "article") */
    type_of: string;
    /** Unique identifier for the article */
    id: number;
    /** Title of the article */
    title: string;
    /** Short description/excerpt of the article */
    description: string;
    /** Readable publication date (e.g., "Jan 1") */
    readable_publish_date: string;
    /** Slug/path of the article */
    slug: string;
    /** Full URL path to the article */
    path: string;
    /** Full URL to the article */
    url: string;
    /** Number of comments on the article */
    comments_count: number;
    /** Number of public reactions */
    public_reactions_count: number;
    /** Number of times the article has been collected/bookmarked */
    collection_id: number | null;
    /** ISO 8601 timestamp of when the article was created */
    created_at: string;
    /** ISO 8601 timestamp of when the article was edited */
    edited_at: string | null;
    /** ISO 8601 timestamp of when the article was crossposted */
    crossposted_at: string | null;
    /** ISO 8601 timestamp of when the article was published */
    published_at: string;
    /** ISO 8601 timestamp of the last comment */
    last_comment_at: string;
    /** Reading time in minutes */
    reading_time_minutes: number;
    /** List of tags associated with the article */
    tag_list: string[];
    /** Comma-separated string of tags */
    tags: string;
    /** URL to the article's cover image */
    cover_image: string | null;
    /** URL to the article's social image */
    social_image: string;
    /** Canonical URL of the article */
    canonical_url: string;
    /** ISO 8601 timestamp of when the article was originally published */
    published_timestamp: string;
    /** Number of positive reactions */
    positive_reactions_count: number;
    /** Flare tag information if present */
    flare_tag?: FlareTag;
    /** Author/user information */
    user: User;
    /** Organization information if the article belongs to one */
    organization?: Organization;
}

/**
 * Query parameters for fetching articles
 */
export interface ArticleQueryParams {
    /** Page number for pagination (default: 1) */
    page?: number;
    /** Number of articles per page (default: 30, max: 1000) */
    per_page?: number;
    /** Filter by tag */
    tag?: string;
    /** Filter by tags (comma-separated) */
    tags?: string;
    /** Exclude tags (comma-separated) */
    tags_exclude?: string;
    /** Filter by username */
    username?: string;
    /** Filter by state: "fresh", "rising", or "all" (default: "all") */
    state?: 'fresh' | 'rising' | 'all';
    /** Filter by top articles: number of days (e.g., 7, 30, 365, infinity) */
    top?: number;
    /** Filter by collection ID */
    collection_id?: number;
}

/**
 * Response wrapper for paginated results
 */
export interface PaginatedResponse<T> {
    /** Array of items in the current page */
    data: T[];
    /** Current page number */
    page: number;
    /** Number of items per page */
    perPage: number;
    /** Whether there are more pages available */
    hasMore: boolean;
}
