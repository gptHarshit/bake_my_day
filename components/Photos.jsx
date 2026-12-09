// Asli bakery photos — teen tarah se dikhti hain:
//   Rotator : rectangle card jisme photo ek kone se aati hai, doosre kone se jati hai
//   Cutout  : gol kata hua cake jo scroll ke saath ghoomta hai
//
// Nayi photo add karni ho to bas public/photos me daalo aur niche list me likho.

export const tacoShots = [
  { src: "/photos/taco-plate.webp", alt: "Four chocolate tacos on a plate" },
  { src: "/photos/taco-berry.webp", alt: "Blueberry taco in a blue chocolate shell" },
  { src: "/photos/taco-lemon.webp", alt: "Lemon taco with white chocolate chips" },
  { src: "/photos/taco-straw.webp", alt: "Strawberry taco with fresh cream" },
  { src: "/photos/taco-fruit.webp", alt: "Tutti frutti taco in a pink shell" },
];

export const cupShots = [
  { src: "/photos/cup-a.webp", alt: "Lavender cup cakes with meringue and pearls" },
  { src: "/photos/cup-c.webp", alt: "Pink and blue rosette cup cakes on a tray" },
  { src: "/photos/cup-b.webp", alt: "A tray of lavender cup cakes" },
  { src: "/photos/cup-d.webp", alt: "Rosette cup cakes in blue cases" },
];

// Reel ke cake cylinder par baithte hain — scroll par poora cylinder ghoomta hai
export const cakeCutouts = [
  { src: "/photos/cake-pink.webp", alt: "Pink cream cake with pearls" },
  { src: "/photos/cake-teal.webp", alt: "Teal and white birthday cake" },
  { src: "/photos/cake-spider.webp", alt: "Red spider web cake" },
  { src: "/photos/cake-girl.webp", alt: "Black and white two tier birthday cake" },
  { src: "/photos/cake-princess.webp", alt: "Half princess, half spider web cake" },
  { src: "/photos/cake-heart.webp", alt: "White cake with a red rosette heart" },
  { src: "/photos/cake-heart2.webp", alt: "Anniversary cake with a red rosette heart" },
];

export const dryCutouts = [
  { src: "/photos/dry-pista.webp", alt: "Pista dry cake with cherries", spin: "360" },
  { src: "/photos/dry-plain.webp", alt: "Plain dry cake with almonds and cherries", spin: "360" },
];

export const bentoShot = {
  src: "/photos/bento-choco.webp",
  alt: "Chocolate bento cake in its box",
};

export function Rotator({ shots, label = "Photos", className = "" }) {
  return (
    <div className={`rotator ${className}`} aria-label={label}>
      {shots.map((shot) => (
        <img
          className="rotator__shot"
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          width="820"
          height="615"
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}

export function Cutout({ src, alt, spin = "tilt", className = "" }) {
  return (
    <img
      className={`cutout ${className}`}
      data-spin={spin}
      src={src}
      alt={alt}
      width="560"
      height="560"
      loading="lazy"
      decoding="async"
    />
  );
}

// Poore cakes section par chhaya rehta hai. Stage sticky hai, isliye jab tak
// user cake list scroll karta hai, cakes list ke peeche ghoomte rehte hain.
export function Reel({ shots, className = "" }) {
  return (
    <div className={`reel ${className}`} aria-hidden="true">
      <div className="reel__stage">
        {shots.map((shot) => (
          <img
            className="cutout reel__shot"
            key={shot.src}
            src={shot.src}
            alt=""
            width="560"
            height="560"
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}
