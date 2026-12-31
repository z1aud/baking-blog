
import Navigation from "../Navigation";
import { sql } from "@/lib/db";

export default async function Page() {
  // Get all recipes from Neon
  const recipes = await sql`
    SELECT *
    FROM recipes
    ORDER BY created_at DESC
  `;

  // Separate wholesome recipes
  const wholesomeRecipes = recipes.filter(
    (recipe) => recipe.is_wholesome
  );

  return (
    <>
      <Navigation />

      <main className="recipes-page">

        {/* INTRODUCTION */}
        <section id="collection" className="recipes-intro">
          <p className="recipes-eyebrow">
            ✦ A TREASURE CHEST OF DELICOUS TREATS ✦
          </p>

          <h1>Audrey's Bakery</h1>



          <p className="recipes-description">
            A collection of my baking discoveries,
            special touches, and favorite recipes!!
          </p>
        </section>

        {/* PAGE NAVIGATION */}
        <div className="recipe-navigation">
          <a href="#collection">Favorites Collection</a>
          <span>✧</span>
          <a href="#all-recipes">New And Improved Recipes</a>
          <span>✧</span>
          <a href="#wholesome">The Healthier Edit</a>
        </div>

        {/* MAIN RECIPE COLLECTION */}
        <section id="all-recipes" className="all-recipes">

          <div className="collection-heading">
            <h2>The Collection of Recipes</h2>
            <p className="collection-script">
              from my kitchen and heart to yours
            </p>
          </div>

          <div className="editorial-recipes">

            {recipes.length > 0 ? (
              <>
                {/* FIRST RECIPE: FEATURED */}
                <article className="featured-recipe">
                  <div className="featured-recipe-image">
                    <img
                      src={recipes[0].image_url || "/cookie.jpg"}
                      alt={recipes[0].title}
                    />
                  </div>

                  <div className="featured-recipe-info">
                    <p className="recipe-category">
                      01 — {recipes[0].category || "FROM THE KITCHEN"}
                    </p>

                    <h3>{recipes[0].title}</h3>

                    <p>{recipes[0].description}</p>

                    <a href={`/recipes/${recipes[0].slug}`}>
                      Discover the recipe →
                    </a>
                  </div>
                </article>

                {/* REMAINING RECIPES */}
                <div className="side-recipes">
                  {recipes.slice(1).map((recipe, index) => (
                    <article className="side-recipe" key={recipe.id}>
                      <img
                        src={recipe.image_url || "/cookie.jpg"}
                        alt={recipe.title}
                      />

                      <div>
                        <p className="recipe-category">
                          {String(index + 2).padStart(2, "0")} —{" "}
                          {recipe.category || "FROM THE KITCHEN"}
                        </p>

                        <h3>{recipe.title}</h3>

                        <a href={`/recipes/${recipe.slug}`}>
                          View recipe →
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <p>No recipes have been added yet. Check back soon!</p>
            )}

          </div>
        </section>

        {/* THE WHOLESOME EDIT */}
        <section id="wholesome" className="wholesome-edit">

          <div className="wholesome-title">
            <p>✧ YUMMY AND CLEAN ✧</p>
            <h2>The Healthy Edit</h2>
            <span>delicous treats, with a little healthy twist</span>
          </div>

          <div className="wholesome-cards">

            {wholesomeRecipes.map((recipe, index) => (
              <article className="wholesome-card" key={recipe.id}>
                <img
                  src={recipe.image_url || "/cookie.jpg"}
                  alt={recipe.title}
                />

                <p className="recipe-category">
                  {String(index + 1).padStart(2, "0")} —{" "}
                  {recipe.category || "WHOLESOME FAVORITES"}
                </p>

                <h3>{recipe.title}</h3>

                <a href={`/recipes/${recipe.slug}`}>
                  Discover recipe →
                </a>
              </article>
            ))}

          </div>

          {wholesomeRecipes.length === 0 && (
            <p className="wholesome-empty">
              A little something wholesome is coming soon...
            </p>
          )}

        </section>

      </main>
    </>
  );
}
