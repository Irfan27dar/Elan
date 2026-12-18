import { NextResponse } from "next/server";
export const revalidate = 3600; // refresh the feed once an hour
// The founder does not want her face on the site, so her portrait posts (06, 19, 25) stay out.
const FALLBACK = [1, 2, 3, 4, 5, 13, 7, 8].map(i => ({
  id: `f${i}`, src: `/media/img/ig-${String(i).padStart(2, "0")}.webp`, href: "https://www.instagram.com/elanbynickelloh/", video: false,
}));
export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return NextResponse.json({ live: false, posts: FALLBACK });
  try {
    const r = await fetch(`https://graph.instagram.com/me/media?fields=id,media_type,media_url,thumbnail_url,permalink&limit=8&access_token=${token}`,
      { next: { revalidate: 3600 } });
    const j = await r.json();
    if (!r.ok || !Array.isArray(j.data)) throw new Error("feed");
    const posts = j.data.map((p: any) => ({ id: p.id, src: p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url, href: p.permalink, video: p.media_type === "VIDEO" }));
    return NextResponse.json({ live: true, posts });
  } catch { return NextResponse.json({ live: false, posts: FALLBACK }); }
}
