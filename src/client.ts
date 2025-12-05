import type { Article, ArticleQueryParams, PaginatedResponse } from './types';

/**
 * DevPress - A TypeScript client for the dev.to API
 * 
 * @example
 * ```typescript
 * import { DevPressClient } from 'devflux';
 * 
 * const client = new DevPressClient();
 * const articles = await client.getArticles({ per_page: 10 });
 * ```
 */
export class DevPressClient {
    private readonly baseUrl = 'https://dev.to/api';

    /**
     * Creates a new DevPress client instance
     * 
     * @example
     * ```typescript
     * const client = new DevPressClient();
     * const articles = await client.getArticles();
     * ```
     */
    constructor() { }

    /**
     * Internal method to make HTTP requests to the dev.to API
     * 
     * @param endpoint - API endpoint path
     * @param params - Query parameters
     * @returns Parsed JSON response
     * @throws Error if the request fails
     */
    private async request<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
        const url = new URL(`${this.baseUrl}${endpoint}`);

        // Add query parameters
        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    url.searchParams.append(key, String(value));
                }
            });
        }

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`DevPress API Error: ${response.status} ${response.statusText}`);
        }

        return response.json();
    }

    /**
     * Fetches a list of articles from dev.to
     * 
     * @param params - Query parameters for filtering and pagination
     * @returns Array of articles
     * 
     * @example
     * ```typescript
     * // Get latest articles
     * const articles = await client.getArticles();
     * 
     * // Get articles with pagination
     * const articles = await client.getArticles({ page: 2, per_page: 20 });
     * 
     * // Get articles by tag
     * const articles = await client.getArticles({ tag: 'javascript' });
     * 
     * // Get top articles from the last 7 days
     * const articles = await client.getArticles({ top: 7 });
     * 
     * // Get fresh articles
     * const articles = await client.getArticles({ state: 'fresh' });
     * ```
     */
    async getArticles(params?: ArticleQueryParams): Promise<Article[]> {
        return this.request<Article[]>('/articles', params);
    }

    /**
     * Fetches articles by a specific username with pagination support
     * 
     * @param username - The dev.to username to fetch articles for
     * @param params - Additional query parameters
     * @returns Array of articles by the specified user
     * 
     * @example
     * ```typescript
     * // Get all articles by a user
     * const articles = await client.getArticlesByUsername('zororaka');
     * 
     * // Get articles with pagination
     * const articles = await client.getArticlesByUsername('zororaka', { 
     *   page: 1, 
     *   per_page: 30 
     * });
     * ```
     */
    async getArticlesByUsername(username: string, params?: Omit<ArticleQueryParams, 'username'>): Promise<Article[]> {
        return this.request<Article[]>('/articles', { ...params, username });
    }

    /**
     * Fetches a single article by its ID
     * 
     * @param id - The article ID
     * @returns The article object
     * 
     * @example
     * ```typescript
     * const article = await client.getArticleById(123456);
     * console.log(article.title);
     * ```
     */
    async getArticleById(id: number): Promise<Article> {
        return this.request<Article>(`/articles/${id}`);
    }

    /**
     * Fetches a single article by username and article path/slug
     * 
     * @param username - The author's username
     * @param slug - The article slug/path
     * @returns The article object
     * 
     * @example
     * ```typescript
     * const article = await client.getArticleByPath('zororaka', 'my-awesome-post');
     * console.log(article.title);
     * ```
     */
    async getArticleByPath(username: string, slug: string): Promise<Article> {
        return this.request<Article>(`/articles/${username}/${slug}`);
    }

    /**
     * Fetches articles with automatic pagination handling
     * 
     * @param params - Query parameters
     * @returns Paginated response with metadata
     * 
     * @example
     * ```typescript
     * const response = await client.getArticlesPaginated({ page: 1, per_page: 30 });
     * console.log(response.data); // Articles array
     * console.log(response.hasMore); // Whether there are more pages
     * console.log(response.page); // Current page number
     * ```
     */
    async getArticlesPaginated(params?: ArticleQueryParams): Promise<PaginatedResponse<Article>> {
        const page = params?.page || 1;
        const perPage = params?.per_page || 30;

        const data = await this.getArticles(params);

        return {
            data,
            page,
            perPage,
            hasMore: data.length >= perPage,
        };
    }

    /**
     * Fetches articles by tag
     * 
     * @param tag - Tag name to filter by
     * @param params - Additional query parameters
     * @returns Array of articles with the specified tag
     * 
     * @example
     * ```typescript
     * const articles = await client.getArticlesByTag('typescript');
     * 
     * // With pagination
     * const articles = await client.getArticlesByTag('typescript', { 
     *   page: 1, 
     *   per_page: 20 
     * });
     * ```
     */
    async getArticlesByTag(tag: string, params?: Omit<ArticleQueryParams, 'tag'>): Promise<Article[]> {
        return this.request<Article[]>('/articles', { ...params, tag });
    }

    /**
     * Fetches top articles from a specified time period
     * 
     * @param days - Number of days to look back (7, 30, 365, or Infinity for all time)
     * @param params - Additional query parameters
     * @returns Array of top articles
     * 
     * @example
     * ```typescript
     * // Top articles from the last week
     * const articles = await client.getTopArticles(7);
     * 
     * // Top articles from the last month
     * const articles = await client.getTopArticles(30);
     * 
     * // Top articles of all time
     * const articles = await client.getTopArticles(Infinity);
     * ```
     */
    async getTopArticles(days: number, params?: Omit<ArticleQueryParams, 'top'>): Promise<Article[]> {
        return this.request<Article[]>('/articles', { ...params, top: days });
    }

    /**
     * Fetches fresh articles (recently published)
     * 
     * @param params - Additional query parameters
     * @returns Array of fresh articles
     * 
     * @example
     * ```typescript
     * const articles = await client.getFreshArticles();
     * 
     * // With pagination
     * const articles = await client.getFreshArticles({ page: 1, per_page: 20 });
     * ```
     */
    async getFreshArticles(params?: Omit<ArticleQueryParams, 'state'>): Promise<Article[]> {
        return this.request<Article[]>('/articles', { ...params, state: 'fresh' });
    }

    /**
     * Fetches rising articles (trending content)
     * 
     * @param params - Additional query parameters
     * @returns Array of rising articles
     * 
     * @example
     * ```typescript
     * const articles = await client.getRisingArticles();
     * 
     * // With pagination
     * const articles = await client.getRisingArticles({ page: 1, per_page: 20 });
     * ```
     */
    async getRisingArticles(params?: Omit<ArticleQueryParams, 'state'>): Promise<Article[]> {
        return this.request<Article[]>('/articles', { ...params, state: 'rising' });
    }
}
