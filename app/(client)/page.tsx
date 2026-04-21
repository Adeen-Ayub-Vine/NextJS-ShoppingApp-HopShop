import Container from "@/components/layout/Container";
import HomeBanner from "@/components/HomeBanner";
//import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <div>
      <Container className="py-10">
        <HomeBanner />
        {/* <ProductGrid /> */}
      </Container>
    </div>
  );
}
