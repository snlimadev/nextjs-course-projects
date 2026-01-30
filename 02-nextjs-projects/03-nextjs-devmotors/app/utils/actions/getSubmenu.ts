import { SubmenuProps } from "../types/submenu.type";

export async function getSubmenu(): Promise<SubmenuProps> {
  try {
    const apiUrl = process.env.COSMIC_API_URL as string;
    const readKey = process.env.COSMIC_READ_KEY as string;

    const url = new URL(`${apiUrl}/objects`);

    url.search = new URLSearchParams({
      pretty: "true",
      query: JSON.stringify({
        type: "pages"
      }),
      limit: "10",
      skip: "0",
      read_key: readKey,
      depth: "1",
      props: "slug,title"
    }).toString();

    const res = await fetch(url.toString(), { next: { revalidate: 120 } });

    if (!res.ok) {
      throw new Error("Failed to fetch submenu data.");
    }

    return res.json();
  } catch {
    throw new Error("Failed to fetch submenu data.");
  }
}