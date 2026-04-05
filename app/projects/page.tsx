import type { Metadata } from "next";
import WorksIntro from "@/components/sections/works/WorksIntro";
import FeaturedProjects from "@/components/sections/works/FeaturedProjects";
import AllProjects from "@/components/sections/works/AllProjects";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Projects - Anesa Pantina",
  description: "Projects built by Anesa Pantina — mobile apps, management systems, web applications, and more.",
  openGraph: {
    title: "Projects - Anesa Pantina",
    description: "Projects built by Anesa Pantina — mobile apps, management systems, web applications, and more.",
    url: "https://anesapantina.dev/projects",
    siteName: "Anesa Pantina",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects - Anesa Pantina",
    description: "Projects built by Anesa Pantina — mobile apps, management systems, web applications, and more.",
  },
};

export default function WorksPage() {
  return (
    <>
      <WorksIntro />
      <FeaturedProjects />
      <AllProjects />
      <Footer />
    </>
  );
}
