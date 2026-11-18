import HeroSection from "@/components/home/HeroSection";
import CollectionsGrid from "@/components/home/CollectionsGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import EditorialStory from "@/components/home/EditorialStory";
import InstagramFeed from "@/components/home/InstagramFeed";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CollectionsGrid />
      <FeaturedProducts />
      <EditorialStory />
      <InstagramFeed />
    </>
  );
}
