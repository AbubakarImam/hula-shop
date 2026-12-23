import CapPicture from "@/components/CapPicture";
import Hero from "@/components/Hero";
import SizeHelper from "@/components/SizeHelper";
import WhatsAppButton from "@/components/WhatsAppButton";
import { caps } from "@/data/caps";

// The home page. Each part below is a section you see when scrolling down.
export default function Home() {
  return (
    <>
      <header>
        <a className="logo" href="#top">Dinka</a>
        <nav>
          <a href="#caps">Caps</a>
          <a href="#size">Your size</a>
        </nav>
      </header>

      <main id="top">
        <Hero caps={caps} />

        <section id="caps">
          <h2>The collection</h2>
          <p>Sample names and drawings, ready for your own caps.</p>
          <div id="grid">
            {caps.map((cap) => (
              <article key={cap.name} style={{ background: cap.ground }}>
                <CapPicture cap={cap} sizes="(max-width: 900px) 50vw, 300px" />
                <h3>{cap.name}</h3>
                <p>{cap.note}</p>
                <WhatsAppButton cap={cap} />
              </article>
            ))}
          </div>
        </section>

        <section id="size">
          <div>
            <h2>Measure once, just above the ears</h2>
            <p>
              Wrap a soft tape around your head, across the middle of your forehead. Keep it
              level and snug, not tight. Between two sizes, take the larger one.
            </p>
          </div>
          <SizeHelper />
        </section>
      </main>

      <footer>
        <a className="logo" href="#top">Dinka</a>
        <a href="#caps">Caps</a>
        <a href="#size">Your size</a>
      </footer>
    </>
  );
}
