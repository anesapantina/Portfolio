import type { Metadata } from "next";
import About from "@/components/sections/About";
import Footer from "@/components/sections/Footer";
import MoreInfo from "@/components/sections/MoreInfo";

export const metadata: Metadata = {
  title: "Anesa Pantina - Portfolio",
  description: "Portfolio of Anesa Pantina, a full-stack developer from Kosovo. Building web apps, mobile apps, and management systems.",
};

export default function Home() {
  return (
    <>
      <About />
      <MoreInfo />
      <Footer />
    </>
  );
}