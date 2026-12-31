
export default function FeaturedRecipes() {
  return (
    <section className="featured-recipes">

      <div className="section-heading">
        <p className="section-subtitle">A LITTLE SOMETHING SWEET</p>
        <h2>Featured Recipes</h2>
        <p>Some of my favorite things to bake and share.</p>
      </div>

      <div className="recipe-grid">

        {/* CHOCOLATE CHIP COOKIES */}
        <div className="recipe-card">
          <img src="/cookie.jpeg" alt="Classic chocolate chip cookies" />

          <div className="recipe-info">
            <p className="recipe-category">COOKIES & BISCUITS</p>
            <h3>Classic Chocolate Chip Cookies</h3>
            <p>Chewy centers, golden edges, and plenty of chocolate.</p>
            <a href="/recipes/choco-chip-cookie">View Recipe →</a>
          </div>
        </div>

        {/* CRANBERRY ORANGE MUFFINS */}
        <div className="recipe-card">
          <img src="/bbmuffin.jpeg" alt="Cranberry orange muffins" />

          <div className="recipe-info">
            <p className="recipe-category">MUFFINS</p>
            <h3>Cranberry Orange Muffins</h3>
            <p>A lovely balance of tart cranberries and citrus sweetness.</p>
            <a href="/recipes/cranberry-orange-muffins">View Recipe →</a>
          </div>
        </div>

        {/* BANANA PANCAKES */}
        <div className="recipe-card">
          <img src="/abpancake.jpeg" alt="Almond flour banana pancakes" />

          <div className="recipe-info">
            <p className="recipe-category">PANCAKES & BREAKFAST</p>
            <h3>Almond Flour Banana Pancakes</h3>
            <p>Soft, hearty pancakes naturally sweetened with banana and honey.</p>
            <a href="/recipes/almond-flour-banana-pancakes">View Recipe →</a>
          </div>
        </div>

      </div>
    </section>
  );
}
