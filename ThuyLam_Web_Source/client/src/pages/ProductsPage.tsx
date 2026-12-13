import FilletProduct from "@/components/FilletProduct";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

export default function ProductsPage() {
  return (
    <>
      <Navigation />
      <main><FilletProduct standalone /></main>
      <Footer />
    </>
  );
}
