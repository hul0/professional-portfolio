import NewHeroSection from "@/components/HomeContent";
import { fetchDevToArticles } from "@/lib/devto";

export default async function Home() {
  const blogs = await fetchDevToArticles();
  return (
    <div>
      <NewHeroSection blogs={blogs} />
    </div>
  );
}
