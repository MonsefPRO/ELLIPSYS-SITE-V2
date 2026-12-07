import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Prestations", path: "/prestations" },
          { name: "Démoussage et hydrofuge de toiture", path: "/prestations/traitement-toiture" },
          { name: "Réglementation du démoussage par drone", path: "/reglementation-demoussage-drone" },
        ]}
      />
      {children}
    </>
  );
}
