import Hero from "@/components/Hero";
import PerformanceImg from "public/performance.jpg";

export default function Performance() {
  return (
    <Hero
      imageData={PerformanceImg}
      imageAlt="Welding"
      title="We serve high performance applications"
    />
  );
}
