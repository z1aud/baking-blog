
export default function Navigation() {
  return (
    <nav>
      <div className="nav-top">

        <p className="nav-edition">
          A BLOG OF BAKING & SWEET RECIPIES
        </p>

        <div className="logo">
          Audrey's Baking <span>Euphoria</span>
        </div>

        <p className="nav-tagline">
          share my love of baking and sweets
        </p>

      </div>

      <div className="nav-bottom">
        <a href="/">Home</a>
        <a href="/recipes">Recipes</a>
        <a href="/about">About</a>
      </div>
    </nav>
  );
}
