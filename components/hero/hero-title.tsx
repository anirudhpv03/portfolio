export function HeroTitle() {
  return (
    <div className="hero-title-layers">
      <h1 className="hero-heading" id="hero-title" data-text-reveal="replay">
        <span className="hero-name" aria-hidden="true">
          {[..."ANIRUDH"].map((letter, index) => <span className="hero-letter" key={`${letter}-${index}`}>{letter}</span>)}
        </span>
        <span className="sr-only">Anirudh P V</span>
      </h1>
    </div>
  );
}
