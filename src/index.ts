/**
 * DevPress - A TypeScript SDK for the dev.to API
 * 
 * @packageDocumentation
 * 
 * DevPress provides a simple, type-safe way to interact with the dev.to API.
 * It includes full TypeScript support with comprehensive type definitions and
 * JSDoc documentation for an excellent developer experience.
 * 
 * @example
 * ```typescript
 * import { DevPressClient } from 'devflux';
 * 
 * const client = new DevPressClient();
 * 
 * // Fetch articles
 * const articles = await client.getArticles({ per_page: 10 });
 * 
 * // Fetch articles by username
 * const userArticles = await client.getArticlesByUsername('zororaka');
 * 
 * // Fetch a specific article
 * const article = await client.getArticleById(123456);
 * ```
 */

export { DevPressClient } from './client';
export type {
    Article,
    User,
    Organization,
    FlareTag,
    ArticleQueryParams,
    PaginatedResponse,
} from './types';
