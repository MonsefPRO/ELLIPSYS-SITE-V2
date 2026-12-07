import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceJsonLd
        name="Démoussage de toiture par drone"
        serviceType="Démoussage et hydrofuge de toiture"
        path="/prix-demoussage-toiture-drone"
        description="Prix constatés sur le marché pour un démoussage de toiture par drone, avec ou sans hydrofuge, comparés aux méthodes avec échafaudage, nacelle ou cordiste. Devis Ellipsys gratuit sous 24 h."
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Tarifs", path: "/tarifs" },
          { name: "Prix d'un démoussage de toiture par drone", path: "/prix-demoussage-toiture-drone" },
        ]}
      />
      {children}
    </>
  );
}
