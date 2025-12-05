/**
 * Basic usage examples for DevPress SDK
 * 
 * This file demonstrates common use cases for the DevPress library.
 * Run with: npx tsx examples/basic-usage.ts
 */

import { DevPressClient } from '../src/index';
import type { Article } from '../src/types';

/**
 * Example 1: Fetch latest articles
 */
async function fetchLatestArticles() {
    console.log('\n=== Example 1: Fetch Latest Articles ===\n');

    const client = new DevPressClient();
    const articles = await client.getArticles({ per_page: 5 });

    articles.forEach((article, index) => {
        console.log(`${index + 1}. ${article.title}`);
        console.log(`   By: ${article.user.name} (@${article.user.username})`);
        console.log(`   Published: ${article.readable_publish_date}`);
        console.log(`   URL: ${article.url}\n`);
    });
}

/**
 * Example 2: Fetch articles by username
 */
async function fetchArticlesByUsername() {
    console.log('\n=== Example 2: Fetch Articles by Username ===\n');

    const client = new DevPressClient();
    const articles = await client.getArticlesByUsername('zororaka', {
        page: 1,
        per_page: 5
    });

    console.log(`Found ${articles.length} articles by zororaka:\n`);

    articles.forEach((article, index) => {
        console.log(`${index + 1}. ${article.title}`);
        console.log(`   Tags: ${article.tag_list.join(', ')}`);
        console.log(`   Reactions: ${article.public_reactions_count}`);
        console.log(`   Comments: ${article.comments_count}\n`);
    });
}

/**
 * Example 3: Fetch articles by tag
 */
async function fetchArticlesByTag() {
    console.log('\n=== Example 3: Fetch Articles by Tag ===\n');

    const client = new DevPressClient();
    const articles = await client.getArticlesByTag('typescript', {
        per_page: 5
    });

    console.log(`Found ${articles.length} articles tagged with 'typescript':\n`);

    articles.forEach((article, index) => {
        console.log(`${index + 1}. ${article.title}`);
        console.log(`   By: ${article.user.name}`);
        console.log(`   Reading time: ${article.reading_time_minutes} min\n`);
    });
}

/**
 * Example 4: Fetch top articles
 */
async function fetchTopArticles() {
    console.log('\n=== Example 4: Fetch Top Articles (Last 7 Days) ===\n');

    const client = new DevPressClient();
    const articles = await client.getTopArticles(7, { per_page: 5 });

    console.log(`Top ${articles.length} articles from the last week:\n`);

    articles.forEach((article, index) => {
        console.log(`${index + 1}. ${article.title}`);
        console.log(`   Reactions: ${article.public_reactions_count}`);
        console.log(`   Comments: ${article.comments_count}`);
        console.log(`   URL: ${article.url}\n`);
    });
}

/**
 * Example 5: Fetch a specific article by ID
 */
async function fetchArticleById() {
    console.log('\n=== Example 5: Fetch Article by ID ===\n');

    const client = new DevPressClient();

    // First, get an article to get its ID
    const articles = await client.getArticles({ per_page: 1 });

    if (articles.length > 0) {
        const articleId = articles[0].id;
        const article = await client.getArticleById(articleId);

        console.log(`Article Details:`);
        console.log(`Title: ${article.title}`);
        console.log(`Description: ${article.description}`);
        console.log(`Author: ${article.user.name} (@${article.user.username})`);
        console.log(`Published: ${article.readable_publish_date}`);
        const tags = Array.isArray(article.tag_list) ? article.tag_list.join(', ') : article.tags;
        console.log(`Tags: ${tags}`);
        console.log(`URL: ${article.url}\n`);
    }
}

/**
 * Example 6: Pagination with metadata
 */
async function fetchWithPagination() {
    console.log('\n=== Example 6: Fetch with Pagination ===\n');

    const client = new DevPressClient();
    const response = await client.getArticlesPaginated({
        page: 1,
        per_page: 10
    });

    console.log(`Page: ${response.page}`);
    console.log(`Per Page: ${response.perPage}`);
    console.log(`Has More: ${response.hasMore}`);
    console.log(`Articles in this page: ${response.data.length}\n`);

    response.data.slice(0, 3).forEach((article, index) => {
        console.log(`${index + 1}. ${article.title}`);
    });
}

/**
 * Example 7: Fetch fresh articles
 */
async function fetchFreshArticles() {
    console.log('\n=== Example 7: Fetch Fresh Articles ===\n');

    const client = new DevPressClient();
    const articles = await client.getFreshArticles({ per_page: 5 });

    console.log(`Found ${articles.length} fresh articles:\n`);

    articles.forEach((article, index) => {
        console.log(`${index + 1}. ${article.title}`);
        console.log(`   Published: ${article.readable_publish_date}\n`);
    });
}

/**
 * Example 8: Error handling
 */
async function errorHandlingExample() {
    console.log('\n=== Example 8: Error Handling ===\n');

    const client = new DevPressClient();

    try {
        // Try to fetch an article with an invalid ID
        await client.getArticleById(999999999);
    } catch (error) {
        console.log('Caught an error:');
        console.log(`Error message: ${error instanceof Error ? error.message : 'Unknown error'}\n`);
    }
}

/**
 * Run all examples
 */
async function runAllExamples() {
    try {
        await fetchLatestArticles();
        await fetchArticlesByUsername();
        await fetchArticlesByTag();
        await fetchTopArticles();
        await fetchArticleById();
        await fetchWithPagination();
        await fetchFreshArticles();
        await errorHandlingExample();

        console.log('\n=== All examples completed successfully! ===\n');
    } catch (error) {
        console.error('Error running examples:', error);
    }
}

// Auto-run examples when executed directly
runAllExamples();

export {
    fetchLatestArticles,
    fetchArticlesByUsername,
    fetchArticlesByTag,
    fetchTopArticles,
    fetchArticleById,
    fetchWithPagination,
    fetchFreshArticles,
    errorHandlingExample,
};
