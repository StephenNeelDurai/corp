import Hero from "@/components/Hero";
import HomeImg from "public/home.jpg";

export default function Home() {
  return (
    <Hero
      imageData={HomeImg}
      imageAlt="Car Factory"
      title="Professional Cloud Hosting"
    />
  );
}
