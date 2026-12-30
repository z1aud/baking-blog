import Navigation from "./Navigation";
import Hero from "./Hero";
import FeaturedRecipes from "./FeaturedRecipes";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <FeaturedRecipes />
    </main>
  );
}