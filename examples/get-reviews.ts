import { FetchLayerAppStore } from '../src';

const client = new FetchLayerAppStore({
  apiKey: process.env.FETCHLAYER_API_KEY ?? '',
});

const reviews = await client.getReviews({
  appId: '1232780281',
  country: 'us',
  pages: 1,
});

console.log(JSON.stringify(reviews, null, 2));
