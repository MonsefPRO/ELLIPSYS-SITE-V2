import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceJsonLd
        name="Nettoyage de façade et de bardage par drone"
        serviceType="Nettoyage de façade"
        path="/nettoyage-facade-drone"
        description="Nettoyage de façades enduites, en pierre, de bardages et de vitrages par drone, sans échafaudage ni nacelle, partout en France sur projet."
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Prestations", path: "/prestations" },
          { name: "Nettoyage de façade par drone", path: "/nettoyage-facade-drone" },
        ]}
      />
      {children}
    </>
  );
}
