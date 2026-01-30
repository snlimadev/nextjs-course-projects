import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { Hero } from "@/app/components/Hero";
import { Container } from "@/app/components/Container";
import { getItemBySlug } from "@/app/utils/actions/getItemBySlug";
import styles from "./styles.module.scss";

interface PostParams {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: PostParams) {
  try {
    const { slug } = await params;
    const { objects } = await getItemBySlug(slug);

    const metadata: Metadata = {
      title: `DevMotors - ${objects[0].title}`,
      description: `${objects[0].metadata.description.text}`,
      keywords: ["devmotors", "troca de óleo", "devmotors troca de óleo"],
      openGraph: {
        title: `DevMotors - ${objects[0].title}`,
        images: [objects[0].metadata.banner.url],
      },
      robots: {
        index: true,
        follow: true,
        nocache: true,
        googleBot: {
          index: true,
          follow: true,
          noimageindex: true,
        },
      },
    };

    return metadata;
  } catch {
    const metadata: Metadata = {
      title: "DevMotors - Sua oficina especializada!",
      description: "Oficina de carros em São Paulo.",
    };

    return metadata;
  }
}

export default async function Post({ params }: PostParams) {
  const { slug } = await params;
  const { objects } = await getItemBySlug(slug);

  return (
    <>
      <Hero
        heading={objects[0].title}
        buttonTitle={objects[0].metadata.button.title}
        buttonUrl={objects[0].metadata.button.url}
        bannerUrl={objects[0].metadata.banner.url}
        icon={<Phone size={24} color="#FFF" />}
      />

      <Container>
        <section className={styles.about}>
          <article className={styles.innerAbout}>
            <h1 className={styles.title}>
              {objects[0].metadata.description.title}
            </h1>

            <p>{objects[0].metadata.description.text}</p>

            {objects[0].metadata.description.button_active && (
              <a
                href={objects[0].metadata.description.button_url}
                target="_blank"
                className={styles.link}
              >
                {objects[0].metadata.description.button_title}
              </a>
            )}
          </article>

          <div className={styles.bannerAbout}>
            <Image
              src={objects[0].metadata.description.banner.url}
              alt={objects[0].title}
              preload
              quality={100}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={styles.imageAbout}
            />
          </div>
        </section>
      </Container>
    </>
  );
}