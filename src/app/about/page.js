
import Navigation from "../Navigation";

export default function About() {
  return (
    <main className="about-page">
      <Navigation />

      <section className="about-intro">
        <p className="about-eyebrow">A LITTLE INTRODUCTION</p>

        <h1>About Me</h1>

        <div className="about-content">
          <h2>Hi, I'm Audrey!</h2>

          <p>
            Some of my earliest and fondest memories are of spending time in
            the kitchen baking alongside my mom. Whether I was mixing
            ingredients, pouring batter, or simply waiting excitedly for a
            fresh batch of treats to come out of the oven, baking was always
            something I looked forward to. I also love seeing the joy in
            people's faces when tasting the treats. I slowly began
            experimenting with different ingredients and ratios, measuring
            different concoctions. My household always loved not-to-sweet
            treats so most of these recipes tend to be on the lighter side
            of sweetness. Because of my love for baking, I found myself
            constantly creating sweets treats and decided to take on
            healthier everyday recipes as well. After perfecting old
            recipes and creating new ones, I want to share my recipes with
            all of you to taste and enjoy!
          </p>
        </div>
      </section>


<section className="about-gallery">
  <div className="gallery-side-note">
    <span className="side-flourish">✧</span>
    <p className="side-eyebrow">A FEW OF MY FAVORITE THINGS</p>
    <h2>Gallery of<br />many treats & lots of<br />memmories.</h2>
    <p className="side-description">
      Some of the little moments & creations
      from my kitchen!
    </p>
    <span className="side-flourish">❀</span>
  </div>

  <div className="about-collage">
    <div className="collage-item collage-one">
      <img src="/macronimg.jpeg" alt="macrons" />
      <p>My vanilla macrons</p>
    </div>

    <div className="collage-item collage-two">
      <img src="/bbyimage.jpeg" alt="baby" />
      <p>Baking as a kid</p>
    </div>

    <div className="collage-item collage-three">
      <img src="/sourdoughimg.jpeg" alt="sourdough" />
      <p>My first sourdough bread creation!</p>
    </div>

    <div className="collage-item collage-four">
      <img src="/mirenge.jpeg" alt="mirrang" />
      <p>Lil critter mirangues!</p>
    </div>

    <div className="collage-item collage-five">
      <img src="bbyimage2.jpeg" alt="Freshly baked cookies" />
      <p>Another childhood memory!</p>
    </div>

    <div className="collage-item collage-six">
      <img src="/pancakecutie.jpeg" alt="Homemade pancakes" />
      <p>critters enjoying the pancakes!</p>
    </div>
  </div>
</section>


    </main>
  );
}
