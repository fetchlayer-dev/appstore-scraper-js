import { FetchLayerAppStore } from '../src';

const client = new FetchLayerAppStore({
  apiKey: process.env.FETCHLAYER_API_KEY ?? '',
});

const results = await client.searchApps({
  query: 'notion',
  country: 'us',
});

console.log(JSON.stringify(results, null, 2));
