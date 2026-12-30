export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">
        <p className="welcome">Join me to</p>

        <h1>
          Bake up <br /> <span>memmories</span>  <br /> 
          with wholesome ingredients,<br /> love & care
        </h1>

        <p className="description">
          Welcome to a world where I share scrumptious recipies 
          including traditional family recipes, spiced up novelty recipes,
          as well as hearty recipes that are not-to-sweet.<br /> <br /> 
          Join me in spreading euphoria one batch at a time!!
        </p>

        <a href="/recipes" className="hero-button">
          Browse Recipes →
        </a>
      </div>

      <div className="hero-image">
        <img src="/cookie.jpeg" alt="Browned butter choco-chip cookie" />
      </div>

    </section>
  );
}