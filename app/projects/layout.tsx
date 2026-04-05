import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anesa Pantina - Projects",
  description: "Explore my portfolio of projects, including mobile apps, management systems, and web applications built with modern technologies.",
};

export default function WorksLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
