import { PostProps } from "../types/post.type";

export async function getItemBySlug(itemSlug: string): Promise<PostProps> {
  try {
    const apiUrl = process.env.COSMIC_API_URL as string;
    const readKey = process.env.COSMIC_READ_KEY as string;

    const url = new URL(`${apiUrl}/objects`);

    url.search = new URLSearchParams({
      pretty: "true",
      query: JSON.stringify({
        slug: itemSlug
      }),
      read_key: readKey,
      depth: "1",
      props: "slug,title,content,metadata"
    }).toString();

    const res = await fetch(url.toString(), { next: { revalidate: 120 } });

    if (!res.ok) {
      throw new Error("Failed to get item by slug.");
    }

    return res.json();
  } catch {
    throw new Error("Failed to get item by slug.");
  }
}