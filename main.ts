// Boost X entry 2026-12-23: posts are listed in POSTS.json
const posts = await Bun.file(new URL("./POSTS.json", import.meta.url)).json();
console.log(`Boost X posts: ${posts.posts.length}`);
for (const p of posts.posts) console.log(p);
