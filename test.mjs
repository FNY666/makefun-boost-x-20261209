import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const data = JSON.parse(await readFile(new URL('./POSTS.json', import.meta.url), 'utf8'));
assert.deepEqual(data, {
  posts: [
    'https://x.com/MuseScout5/status/2130793497410326767',
    'https://x.com/MuseScout5/status/2130795008827752616',
    'https://x.com/MuseScout5/status/2130796889268424818',
    'https://x.com/MuseScout5/status/2130798358105366806',
  ],
});
