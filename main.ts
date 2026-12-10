import { readFile } from 'node:fs/promises';

type PostList = { posts: string[] };
type FxTweet = {
  code: number;
  tweet?: { id: string; author: { screen_name: string } };
};

const expected = new Set([
  '2130793497410326767',
  '2130795008827752616',
  '2130796889268424818',
  '2130798358105366806',
]);
const list = JSON.parse(await readFile(new URL('./POSTS.json', import.meta.url), 'utf8')) as PostList;
if (list.posts.length !== 4) throw new Error(`Expected 4 posts, found ${list.posts.length}`);

for (const url of list.posts) {
  const match = /^https:\/\/x\.com\/MuseScout5\/status\/(\d+)$/.exec(url);
  if (!match || !expected.has(match[1])) throw new Error(`Unexpected post URL: ${url}`);

  const response = await fetch(`https://api.fxtwitter.com/status/${match[1]}`);
  if (!response.ok) throw new Error(`Public post lookup failed (${response.status}): ${url}`);
  const result = await response.json() as FxTweet;
  if (result.code !== 200 || result.tweet?.id !== match[1] || result.tweet.author.screen_name.toLowerCase() !== 'musescout5') {
    throw new Error(`Post is unavailable or has an unexpected author: ${url}`);
  }
  console.log(`LIVE @${result.tweet.author.screen_name} ${url}`);
}

console.log(`Verified ${list.posts.length} public posts.`);
