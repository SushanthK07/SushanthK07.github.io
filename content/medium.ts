import { profile } from "@/content/profile";
import { writing } from "@/content/experience";

export type Post = { title: string; href: string; platform: string; year: string };

const FEED_URL = `https://medium.com/feed/${profile.links.medium.split("/").pop()}`;

const readTag = (item: string, tag: string) =>
  item
    .match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`))?.[1]
    ?.trim();

export async function getPosts(): Promise<{ posts: Post[]; live: boolean }> {
  try {
    const response = await fetch(FEED_URL, {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio feed reader)" },
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error(`Medium feed returned ${response.status}`);
    const xml = await response.text();
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => {
        const title = readTag(item!, "title");
        const link = readTag(item!, "link")?.split("?")[0];
        const published = readTag(item!, "pubDate");
        if (!title || !link) return null;
        return {
          title,
          href: link,
          platform: "Medium",
          year: published ? String(new Date(published).getFullYear()) : "",
        };
      })
      .filter((post): post is Post => post !== null);
    if (posts.length === 0) throw new Error("Medium feed had no posts");
    return { posts, live: true };
  } catch {
    return { posts: [...writing].reverse(), live: false };
  }
}
