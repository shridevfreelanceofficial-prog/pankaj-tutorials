import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HomePreviews from "@/components/home/HomePreviews";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <AboutPreview />
      <WhyChooseUs />
      <HomePreviews />
    </div>
  );
}
