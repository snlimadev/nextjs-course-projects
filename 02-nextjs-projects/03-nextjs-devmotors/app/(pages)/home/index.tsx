import { Phone } from "lucide-react";
import { Submenu } from "@/app/components/home/Submenu";
import { Hero } from "@/app/components/Hero";
import { Container } from "@/app/components/Container";
import { Services } from "@/app/components/home/Services";
import { Contacts } from "@/app/components/home/Contacts";
import { getDataHome } from "@/app/utils/actions/getDataHome";
import { getSubmenu } from "@/app/utils/actions/getSubmenu";

export default async function Home() {
  const [{ object }, submenu] = await Promise.all([
    getDataHome(),
    getSubmenu()
  ]);

  return (
    <main>
      {submenu.objects.length > 0 && (
        <Submenu submenu={submenu} />
      )}

      <Hero
        heading={object.metadata.heading}
        bannerUrl={object.metadata.banner.url}
        buttonTitle={object.metadata.cta_button.title}
        buttonUrl={object.metadata.cta_button.url}
        icon={<Phone size={24} color="#FFF" />}
      />

      <Container>
        <Services object={object} />

        <Contacts object={object} />
      </Container>
    </main>
  );
}