import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceJsonLd name="Destruction de nids de frelons par drone" serviceType="Destruction de nids de frelons asiatiques en hauteur par drone" path="/prestations/nuisibles" description="Destruction de nids de frelons asiatiques en hauteur par drone : produit biocide autorisé injecté à distance par des applicateurs certifiés Certibiocide, retrait du nid inclus." />
      <BreadcrumbJsonLd items={[{ name: "Prestations", path: "/prestations" }, { name: "Destruction de nids de frelons", path: "/prestations/nuisibles" }]} />
      {children}
    </>
  );
}
