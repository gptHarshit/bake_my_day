import {
  Rotator,
  Reel,
  Cutout,
  tacoShots,
  cupShots,
  cakeCutouts,
  dryCutouts,
  bentoShot,
} from "./Photos";
import {
  cupcakes,
  tacos,
  tiramisu,
  bento,
  cakes,
  indianCakes,
  dryCakes,
  rupee,
} from "../data/menu";

function Drip({ from }) {
  return <div className="drip" style={{ "--from": `var(--${from})` }} aria-hidden="true" />;
}

function Head({ id, title, sticker, children }) {
  return (
    <header className="layer__head">
      <div className="layer__title">
        <h2 id={id}>{title}</h2>
        {sticker && (
          <span className="sticker">
            <span className="sr-only">Prices are for </span>
            {sticker}
          </span>
        )}
      </div>
      {children && <p className="layer__lede">{children}</p>}
    </header>
  );
}

// kind "light" / "dark" ho to price ek rangeen chip me aata hai.
function Price({ value, kind }) {
  if (value === null || value === undefined) {
    return (
      <span className="na">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not available</span>
      </span>
    );
  }
  if (kind) return <span className={`chip chip--${kind}`}>{rupee(value)}</span>;
  return <span className="price">{rupee(value)}</span>;
}

// Do label + do price — cake rows, tacos aur cup cakes teeno me yahi shakal hai.
function PricePair({ items }) {
  return (
    <dl className="pair">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>
            <Price value={item.value} kind={item.kind} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CakeRow({ cake }) {
  // Red Velvet jaise cake ke apne options hote hain, baaki sab premix + scratch
  const items = cake.options
    ? cake.options.map((option, i) => ({
        label: option.label,
        value: option.price,
        kind: i === 0 ? "light" : "dark",
      }))
    : [
        { label: "Premix", value: cake.premix, kind: "light" },
        { label: "Scratch", value: cake.scratch, kind: "dark" },
      ];

  return (
    <li data-reveal-item className={cake.options ? "is-special" : undefined}>
      <div className="cakelist__name">
        {cake.name}
        {cake.note && <small>{cake.note}</small>}
      </div>
      <PricePair items={items} />
    </li>
  );
}

export default function Menu() {
  return (
    <>
      {/* 1. Special elements — copy page 1 */}
      <section className="layer layer--cream layer--first" aria-labelledby="special">
        <div className="wrap">
          <Head id="special" title="Special elements">
            Cup cakes, chocolate tacos and tiramisu.
          </Head>

          <div className="specials" data-reveal>
            <article className="spec spec--wide spec--media" data-reveal-item>
              <Rotator shots={cupShots} label="Photos of our cup cakes" />
              <div>
              <div className="spec__head">
                <h3>Cup cakes</h3>
                <p>{cupcakes.note}</p>
              </div>
              <div className="packs">
                <div className="packs__row packs__row--head" aria-hidden="true">
                  <span />
                  <span>Pack of 4</span>
                  <span>Pack of 6</span>
                </div>
                {cupcakes.rows.map((row) => (
                  <div className="packs__row" key={row.name}>
                    <span className="packs__name">{row.name}</span>
                    <span>
                      <span className="sr-only">Pack of 4 </span>
                      <Price value={row.pack4} kind="light" />
                    </span>
                    <span>
                      <span className="sr-only">Pack of 6 </span>
                      <Price value={row.pack6} kind="dark" />
                    </span>
                  </div>
                ))}
              </div>
              </div>
            </article>

            <article className="spec spec--wide spec--media" data-reveal-item>
              <Rotator shots={tacoShots} label="Photos of our tacos" />
              <div>
              <div className="spec__head">
                <h3>Tacos</h3>
                <p>Crisp chocolate shells, in two sizes.</p>
              </div>
              <div className="packs">
                <div className="packs__row packs__row--head" aria-hidden="true">
                  <span />
                  <span>Small</span>
                  <span>Large</span>
                </div>
                {tacos.map((taco) => (
                  <div className="packs__row" key={taco.name}>
                    <span className="packs__name">{taco.name}</span>
                    <span>
                      <span className="sr-only">Small </span>
                      <Price value={taco.small} kind="light" />
                    </span>
                    <span>
                      <span className="sr-only">Large </span>
                      <Price value={taco.large} kind="dark" />
                    </span>
                  </div>
                ))}
              </div>
              </div>
            </article>

            <article className="spec" data-reveal-item>
              <div className="spec__head">
                <h3>{tiramisu.name}</h3>
              </div>
              <PricePair
                items={[{ label: tiramisu.note, value: tiramisu.price, kind: "dark" }]}
              />
            </article>
          </div>
        </div>
      </section>

      {/* 2. Cakes — copy page 2, 3 aur 4 ka upar ka hissa */}
      <section className="layer layer--white layer--reeled" aria-labelledby="cakes">
        <Drip from="cream" />
        <Reel shots={cakeCutouts} />
        <div className="wrap">
          <Head id="cakes" title="Cakes" sticker="½ kg">
            Cream cakes, made two ways. Premix based uses a ready cake mix. Scratch
            based means we make the batter from scratch.
          </Head>
          <aside className="cloud" aria-label="Lowest price cake">
            <span className="cloud__shape" aria-hidden="true">
              <span />
            </span>
            <Cutout {...bentoShot} spin="360" className="cloud__photo" />
            <div>
              <p className="cloud__eyebrow">{bento.eyebrow}</p>
              <h3>Try a {bento.name} first</h3>
              <p className="cloud__line">{bento.line}</p>
            </div>
            <span className="cloud__price">
              <small>from</small>
              {rupee(bento.from)}
            </span>
          </aside>

          <ul className="cakelist" data-reveal>
            {cakes.map((cake) => (
              <CakeRow cake={cake} key={cake.name} />
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Indian sweet flavour cakes — copy page 4 ka neeche ka hissa */}
      <section className="layer layer--milk" aria-labelledby="indian-sweets">
        <Drip from="white" />
        <div className="wrap">
          <Head id="indian-sweets" title="Indian sweet flavour cakes" sticker="½ kg">
            Your favourite mithai, baked into a cake.
          </Head>
          <ul className="bigrows" data-reveal>
            {indianCakes.map((cake) => (
              <li key={cake.name} data-reveal-item>
                <h3>{cake.name}</h3>
                <PricePair
                  items={[
                    { label: "Premix", value: cake.premix, kind: "light" },
                    { label: "Scratch", value: cake.scratch, kind: "dark" },
                  ]}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Dry cakes — copy page 5 */}
      <section className="layer layer--dark" aria-labelledby="dry-cakes">
        <Drip from="milk" />
        <div className="wrap">
          <div className="headshots">
            <Head id="dry-cakes" title="Dry cakes" sticker="½ kg">
              Plain, no-cream cakes. The kind that sits next to a cup of chai.
            </Head>
            <div className="headshots__pair">
              {dryCutouts.map((shot) => (
                <Cutout key={shot.src} {...shot} />
              ))}
            </div>
          </div>
          <ul className="pricelist" data-reveal>
            {dryCakes.map((cake) => (
              <li
                key={cake.name}
                data-reveal-item
                className={cake.price === null ? "is-off" : undefined}
              >
                <span className="pricelist__name">{cake.name}</span>
                <span className="pricelist__dots" aria-hidden="true" />
                {cake.price === null ? (
                  <span className="pricelist__off">Not available</span>
                ) : (
                  <Price value={cake.price} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export { Drip };
