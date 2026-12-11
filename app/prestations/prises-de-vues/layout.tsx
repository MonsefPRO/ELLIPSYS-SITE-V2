import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceJsonLd name="Prises de vues aériennes par drone" serviceType="Photographie et vidéo aériennes par drone" path="/prestations/prises-de-vues" description="Photos et vidéos aériennes 4K par drone pour l'immobilier, les domaines viticoles, l'événementiel et le suivi de chantier." />
      <BreadcrumbJsonLd items={[{ name: "Prestations", path: "/prestations" }, { name: "Prises de vues aériennes", path: "/prestations/prises-de-vues" }]} />
      {children}
    </>
  );
}
