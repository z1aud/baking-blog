
import { sql } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function RecipePage({ params }) {
  const { slug } = await params;

  // Find the recipe
  const recipes = await sql`
    SELECT *
    FROM recipes
    WHERE slug = ${slug}
    LIMIT 1
  `;

  if (recipes.length === 0) {
    notFound();
  }

  const recipe = recipes[0];

  // Find ingredients and instructions
  const [ingredients, steps] = await Promise.all([
    sql`
      SELECT *
      FROM ingredients
      WHERE recipe_id = ${recipe.id}
      ORDER BY sort_order
    `,
    sql`
      SELECT *
      FROM recipe_steps
      WHERE recipe_id = ${recipe.id}
      ORDER BY step_number
    `
  ]);

  return (
    <main className="individual-recipe">

      <a href="/recipes" className="back-to-recipes">
        ← Back to the Recipe Collection
      </a>

      {/* RECIPE INTRODUCTION */}
      <section className="recipe-hero">

        <p className="recipe-category">
          {recipe.category}
        </p>

        <h1>{recipe.title}</h1>

        <p className="recipe-intro">
          {recipe.description}
        </p>

        <div className="recipe-story">

          <img
            src={recipe.image_url || "/cookie.jpg"}
            alt={recipe.title}
          />

          <div className="author-note">

            <span className="note-decoration">✧ ❀ ✧</span>

            <p className="recipe-category">
              A LITTLE NOTE FROM AUDREY
            </p>

            <h2> Baker's Note</h2>

            <p>{recipe.baker_note}</p>

          </div>
        </div>
      </section>

      {/* RECIPE DETAILS */}
      <section className="recipe-details">

        <div>
          <span>PREP TIME</span>
          <p>{recipe.prep_time ?? "—"}{recipe.prep_time != null ? " min" : ""}</p>
        </div>

        <div>
          <span>BAKE TIME</span>
          <p>{recipe.bake_time ?? "—"}{recipe.bake_time != null ? " min" : ""}</p>
        </div>

        <div>
          <span>SERVINGS</span>
          <p>{recipe.servings ?? "—"}</p>
        </div>

        <div>
          <span>DIFFICULTY</span>
          <p>{recipe.difficulty || "—"}</p>
        </div>

      </section>

      {/* INGREDIENTS AND METHOD */}
      <section className="recipe-content">

        <div className="ingredients">

          <p className="recipe-category">
            GATHER YOUR INGREDIENTS
          </p>

          <h2>Ingredients</h2>

          <div className="ingredient-box">

            {ingredients.map((ingredient) => (
              <div className="ingredient-item" key={ingredient.id}>

                <label>
                  <input type="checkbox" />

                  {ingredient.quantity && (
                    <strong>{ingredient.quantity} </strong>
                  )}

                  {ingredient.ingredient_name}
                </label>

                {ingredient.notes && (
                  <span>{ingredient.notes}</span>
                )}

                {ingredient.why_this && (
                  <details>
                    <summary>✧ Why this?</summary>
                    <p>{ingredient.why_this}</p>
                  </details>
                )}

              </div>
            ))}

          </div>
        </div>

        <div className="instructions">

          <p className="recipe-category">
            A LITTLE STEP BY STEP
          </p>

          <h2>The Method</h2>

          {steps.map((step) => (
            <div className="method-placeholder" key={step.id}>

              <p>
                {String(step.step_number).padStart(2, "0")}
              </p>

              <h3>{step.heading}</h3>

              <span>{step.instruction}</span>

            </div>
          ))}

        </div>

      </section>

    </main>
  );
}
