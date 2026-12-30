export default function FeaturedRecipes() {
  return (
    <section className="featured-recipes">

      <div className="section-heading">
        <p className="section-subtitle">A LITTLE SOMETHING SWEET</p>
        <h2>Featured Recipes</h2>
        <p>Some of my favorite things to bake and share.</p>
      </div>

      <div className="recipe-grid">

        <div className="recipe-card">
          <img src="/cake.jpg" alt="Raspberry cake" />

          <div className="recipe-info">
            <p className="recipe-category">CAKES & CUPCAKES</p>
            <h3>Raspberry Dream Cake</h3>
            <p>A soft, delicate cake with sweet raspberries.</p>
            <a href="/recipes/raspberry-cake">View Recipe →</a>
          </div>
        </div>
        <div className="recipe-card">
  <img src="/cookies.jpg" alt="Freshly baked cookies" />

  <div className="recipe-info">
    <p className="recipe-category">COOKIES</p>
    <h3>Classic Butter Cookies</h3>
    <p>Simple, buttery, and perfect with a cup of tea.</p>
    <a href="/recipes/butter-cookies">View Recipe →</a>
  </div>
</div>

<div className="recipe-card">
  <img src="/tart.jpg" alt="Fresh fruit tart" />

  <div className="recipe-info">
    <p className="recipe-category">TARTS & PIES</p>
    <h3>Summer Berry Tart</h3>
    <p>A lovely combination of fresh berries and cream.</p>
    <a href="/recipes/berry-tart">View Recipe →</a>
  </div>
</div>
      </div>
    </section>
  );
}