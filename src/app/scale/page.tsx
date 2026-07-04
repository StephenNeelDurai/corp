import Hero from "@/components/Hero";
import ScaleImg from "public/scale.jpg";

export default function Scale() {
  return (
    <Hero
      imageData={ScaleImg}
      imageAlt="Steel factory"
      title="Scal your app to infinity"
    />
  );
}
