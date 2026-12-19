// Quick live test: appstore-scraper-js
// Usage: FETCHLAYER_API_KEY=ss-... bun examples/live-test.ts
import { FetchLayerAppStore } from '../src';

const appstore = new FetchLayerAppStore({
  apiKey: process.env.FETCHLAYER_API_KEY!,
});

// Test searchApps
const search = await appstore.searchApps({ query: 'notion', country: 'us' });
console.log(`✅ searchApps: ${search.results?.length ?? 0} results`);

// Test getReviews
const reviews = await appstore.getReviews({
  appId: '1232780281',
  country: 'us',
  pages: 1,
});
console.log(`✅ getReviews: ${reviews.reviews?.length ?? 0} reviews (${reviews.pagesFetched} pages)`);
if (reviews.reviews?.length) {
  const r = reviews.reviews[0];
  console.log(`   ${r.rating}★ "${r.title}" — "${r.review?.slice(0, 60)}..."`);
}
