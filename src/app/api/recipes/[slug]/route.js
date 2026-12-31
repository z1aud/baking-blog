
import { sql } from "@/lib/db";

export async function GET(request, { params }) {
  try {
    // Get the slug from the URL
    const { slug } = await params;

    // Find the main recipe
    const recipes = await sql`
      SELECT *
      FROM recipes
      WHERE slug = ${slug}
      LIMIT 1
    `;

    // Check whether the recipe exists
    if (recipes.length === 0) {
      return Response.json(
        { message: "Recipe not found" },
        { status: 404 }
      );
    }

    const recipe = recipes[0];

    // Get its ingredients and instructions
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

    // Send everything back
    return Response.json({
      recipe,
      ingredients,
      steps
    });

  } catch (error) {
    console.error("Error fetching recipe:", error);

    return Response.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
