import { HomeProps } from "../types/home.type";

export async function getDataHome(): Promise<HomeProps> {
  try {
    const apiUrl = process.env.COSMIC_API_URL as string;
    const objectId = process.env.COSMIC_HOME_OBJECT_ID as string;
    const readKey = process.env.COSMIC_READ_KEY as string;

    const url = new URL(`${apiUrl}/objects/${objectId}`);

    url.search = new URLSearchParams({
      pretty: "true",
      read_key: readKey,
      depth: "1",
      props: "slug,title,metadata"
    }).toString();

    const res = await fetch(url.toString(), { next: { revalidate: 120 } });

    if (!res.ok) {
      throw new Error("Failed to fetch data.");
    }

    return res.json();
  } catch {
    throw new Error("Failed to fetch data.");
  }
}