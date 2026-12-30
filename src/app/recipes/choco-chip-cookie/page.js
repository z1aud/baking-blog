
export default function ChocolateChipCookie() {
  return (
    <main className="individual-recipe">
      <a href="/recipes" className="back-to-recipes">
  ← Back to the Recipe Collection
</a>
      {/* RECIPE INTRODUCTION */}
      <section className="recipe-hero">

        <p className="recipe-category">COOKIES & BISCUITS</p>

        <h1>Classic Chocolate Chip Cookies</h1>

        <p className="recipe-intro">
          Golden around the edges, soft in the middle,
          and filled with delicious chocolate chips.
        </p>

        <div className="recipe-story">

          <img
            src="/cookie.jpg"
            alt="Chocolate chip cookies"
          />

        
        <div className="author-note">
          <span className="note-decoration">✧ ❀ ✧</span>

          <p className="recipe-category">A LITTLE NOTE FROM AUDREY</p>

          <h2>The Baker's Note</h2>

          <p>
            These are the cookies I always come back to.
            I love the contrast between their golden edges
            and soft centers, with little pockets of melted
            chocolate in every bite.
          </p>

          <span className="note-signature">With love, Audrey ♡</span>
        </div>


        </div>
      </section>

      {/* RECIPE DETAILS */}
      <section className="recipe-details">
        <div>
          <span>PREP TIME</span>
          <p>—</p>
        </div>

        <div>
          <span>BAKE TIME</span>
          <p>—</p>
        </div>

        <div>
          <span>SERVINGS</span>
          <p>—</p>
        </div>

        <div>
          <span>DIFFICULTY</span>
          <p>—</p>
        </div>
      </section>

      {/* INGREDIENTS AND METHOD */}
      <section className="recipe-content">

        <div className="ingredients">
          <p className="recipe-category">GATHER YOUR INGREDIENTS</p>
          <h2>Ingredients</h2>

          <div className="ingredient-box">

            <div className="ingredient-item">
              <label>
                <input type="checkbox" />
                Unsalted butter
              </label>
              <span>Room temperature</span>

              <details>
                <summary>✧ Why this?</summary>
                <p>
                  Butter adds richness and flavor, while helping
                  create the cookies' tender texture.
                </p>
              </details>
            </div>

            <div className="ingredient-item">
              <label>
                <input type="checkbox" />
                Brown sugar
              </label>
            <details>
              <summary>✧ Why this?</summary>
              <p>
                Brown sugar adds moisture and helps create
                a softer, chewier cookie.
              </p>
            </details>
            </div>

            <div className="ingredient-item">
              <label>
                <input type="checkbox" />
                All-purpose flour
              </label>

              <details>
                <summary>✧ Why this?</summary>
                <p>
                  Flour provides the structure that holds
                  the cookies together.
                </p>
              </details>
            </div>

          </div>
        </div>

        <div className="instructions">
          <p className="recipe-category">A LITTLE STEP BY STEP</p>
          <h2>The Method</h2>

          <div className="method-placeholder">
            <p>01</p>
            <h3>Prepare your ingredients</h3>
            <span>We'll add the first step here.</span>
          </div>

          <div className="method-placeholder">
            <p>02</p>
            <h3>Bring everything together</h3>
            <span>We'll add the next step here.</span>
          </div>

        </div>

      </section>

    </main>
  );
}
