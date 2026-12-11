import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceJsonLd name="Entretien du patrimoine bâti par drone" serviceType="Nettoyage et entretien de monuments historiques par drone" path="/prestations/patrimoine" description="Nettoyage et traitement doux par drone des monuments historiques, de la pierre de taille et des enduits traditionnels, avec des produits compatibles avec les exigences ABF." />
      <BreadcrumbJsonLd items={[{ name: "Prestations", path: "/prestations" }, { name: "Entretien du patrimoine bâti", path: "/prestations/patrimoine" }]} />
      {children}
    </>
  );
}
