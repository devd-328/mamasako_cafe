import Link from "next/link";
import { getMenu } from "@/lib/menu";
import { Banner } from "@/components/site/banner";
import { ItemCard } from "@/components/site/item-card";
import { COOKIE_IMG, HERO } from "@/lib/site";

export default async function Home() {
  const { categories } = await getMenu();
  const popular = categories.flatMap((cat) => cat.items.filter((i) => i.popular).map((item) => ({ item, cat })));
  /* eslint-disable @next/next/no-img-element */
  return (
    <main>
      <Banner />
      <div className="wrap">
        <div className="ribbon">
          <img src={COOKIE_IMG} alt="" />
          Free cookie with every cup of coffee
        </div>

        <div className="block-head">
          <div><h2>Popular right now</h2><p>What Karachi keeps ordering</p></div>
          <Link className="link-arrow" href="/menu">Full menu →</Link>
        </div>
        <div className="row">
          {popular.map(({ item, cat }) => <ItemCard key={item.id} item={item} cat={cat} />)}
        </div>

        <div className="block-head"><div><h2>Browse the menu</h2><p>Pick a category</p></div></div>
        <div className="tiles">
          {categories.map((c) => (
            <Link key={c.id} className="tile" href={`/menu#${c.id}`}>
              <img src={c.items[0].image} alt="" loading="lazy" />
              <b>{c.name}</b>
              <small>{c.items.length} items{c.instore ? " · in store" : ""}</small>
            </Link>
          ))}
        </div>

        <section className="story-teaser">
          <div className="pic" style={{ backgroundImage: `url("${HERO}")` }} role="img" aria-label="A yellow Mamasako cup with latte art" />
          <div className="txt">
            <p className="eyebrow" style={{ color: "var(--mustard)" }}>Our story</p>
            <h2>An old lady, a stone house and a tray of cookies.</h2>
            <p>In the 1920s, in a quiet Sicilian village, a kind old woman served coffee to anyone who knocked. One day she put cookies beside the cups. Her customers called her “Mamasako”.</p>
            <Link className="btn alt" href="/story">Read our story →</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
