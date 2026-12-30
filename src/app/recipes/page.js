import Navigation from "../Navigation";
export default function Page() {
 return (
  <>
    <Navigation />

    <main className="recipes-page">

      {/* INTRODUCTION */}
      <section id="collection" className="recipes-intro">
        <p className="recipes-eyebrow">
          ✦ A JOURNAL OF SWEET THINGS ✦
        </p>

        <h1>The Art of Baking</h1>

        <p className="recipes-script">
          a little sweetness, a little inspiration...
        </p>

        <p className="recipes-description">
          A collection of recipes, kitchen discoveries,
          and little things worth sharing.
        </p>
      </section>

      {/* PAGE NAVIGATION */}
      <div className="recipe-navigation">
        <a href="#collection">The Collection</a>
        <span>✧</span>
        <a href="#all-recipes">The Recipes</a>
        <span>✧</span>
        <a href="#wholesome">The Wholesome Edit</a>
      </div>

      {/* MAIN RECIPE COLLECTION */}
      <section id="all-recipes" className="all-recipes">

        <div className="collection-heading">
          <p className="recipes-eyebrow">GATHERED WITH LOVE</p>
          <h2>The Recipes</h2>
          <p className="collection-script">
            from my kitchen to yours
          </p>
        </div>

        <div className="editorial-recipes">

          <article className="featured-recipe">
            <div className="featured-recipe-image">
              <img src="/cake.jpg" alt="Raspberry cake" />
            </div>

            <div className="featured-recipe-info">
              <p className="recipe-category">01 — CAKES & CUPCAKES</p>
              <h3>Raspberry Dream Cake</h3>
              <p>
                A soft, delicate cake with sweet raspberries.
                A lovely centerpiece for any occasion.
              </p>
              <a href="/recipes/raspberry-cake">
                Discover the recipe →
              </a>
            </div>
          </article>

          <div className="side-recipes">

            <article className="side-recipe">
              <img src="/cookies.jpg" alt="Butter cookies" />
              <div>
                <p className="recipe-category">02 — COOKIES</p>
                <h3>Classic Butter Cookies</h3>
                <a href="/recipes/butter-cookies">
                  View recipe →
                </a>
              </div>
            </article>

            <article className="side-recipe">
              <img src="/tart.jpg" alt="Summer berry tart" />
              <div>
                <p className="recipe-category">03 — TARTS & PIES</p>
                <h3>Summer Berry Tart</h3>
                <a href="/recipes/berry-tart">
                  View recipe →
                </a>
              </div>
            </article>

          </div>
        </div>
      </section>

     
{/* THE WHOLESOME EDIT */}
<section id="wholesome" className="wholesome-edit">

  <div className="wholesome-title">
    <p>✧ A LITTLE BALANCE ✧</p>
    <h2>The Wholesome Edit</h2>
    <span>lovely things, made a little differently</span>
  </div>

  <div className="wholesome-cards">

    <article className="wholesome-card">
      <img src="/muffins.jpg" alt="Banana oat muffins" />
      <p className="recipe-category">01 — BREAKFAST</p>
      <h3>Banana Oat Muffins</h3>
      <a href="/recipes/banana-oat-muffins">Discover recipe →</a>
    </article>

    <article className="wholesome-card">
      <img src="/granola.jpg" alt="Homemade granola" />
      <p className="recipe-category">02 — PANTRY FAVORITES</p>
      <h3>Homemade Granola</h3>
      <a href="/recipes/homemade-granola">Discover recipe →</a>
    </article>

    <article className="wholesome-card">
      <img src="/parfait.jpg" alt="Berry yogurt parfait" />
      <p className="recipe-category">03 — SOMETHING FRESH</p>
      <h3>Berry Yogurt Parfait</h3>
      <a href="/recipes/berry-yogurt-parfait">Discover recipe →</a>
    </article>

  </div>
</section>


    </main>
  </>
);
}
