import Hero from "@/components/Hero";
import ReliabilityImg from "public/reliability.jpg";

export default function Reliability() {
  return (
    <Hero
      imageData={ReliabilityImg}
      imageAlt="Welding"
      title="Super high reliability hosting"
    />
  );
}
