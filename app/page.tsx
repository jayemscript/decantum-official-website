import Image from "next/image";
import BackgroundAudio from "./background-audio";
import ConceptArtGallery from "./concept-art-gallery";
import SiteNavigation from "./site-navigation";

const people = [
  {
    name: "Decant",
    type: "Bioengineered Human",
    image: "Decant.jpeg",
    tint: "#73958d",
    themes: "Bioengineering · Identity · Exploitation",
    text: "Grown in the hidden laboratories of Blink Industries, Decant escapes into a world built to celebrate engineered life. Beyond the facility walls lies a harder question: is superiority a purpose, or simply another corporate design?",
  },
  {
    name: "Dreg",
    type: "Natural Human — Outcast",
    image: "Dreg.jpeg",
    tint: "#ad8359",
    themes: "Isolation · Survival · Ingenuity",
    text: "A gifted mind left behind by a civilization that no longer needs it. Among the discarded, Dreg must build a future from what remains—and prove that ingenuity can outlast the systems that wrote humanity off.",
  },
  {
    name: "Detective",
    type: "Undetermined",
    image: "Detective.jpeg",
    tint: "#718b9b",
    themes: "Mystery · Corruption · Justice",
    text: "A trail of disappearances leads into an illegal consciousness-transfer network. Every answer opens a deeper breach in the city’s carefully maintained story. How much truth can justice survive?",
  },
  {
    name: "Nat",
    type: "Natural Human",
    image: "Nats.jpeg",
    tint: "#aaa17c",
    themes: "Mortality · Hope · Human legacy",
    text: "One of the last natural humans in an age designed to move beyond them. In a city that has learned to live without its origins, Nat’s ordinary life may carry an extraordinary purpose.",
  },
  {
    name: "Proto",
    type: "Experimental Bioengineered Lifeform",
    image: "Proto.jpeg",
    tint: "#93a4a3",
    themes: "Consciousness · Freedom · Free will",
    text: "An unfinished creation begins to remember, feel, and ask questions of its own. Built for a purpose it never chose, Proto follows the uncertain boundary between its design and its desire to live freely.",
  },
] as const;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <BackgroundAudio />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteNavigation />
      <main id="main">
        <div className="hero-stage">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> AN ISOMETRIC NARRATIVE RPG
            </p>
            <h1 id="hero-title">DECANTUM</h1>
            <p className="season">
              S E A S O N &nbsp; I <span>—</span> O R I G I N S
            </p>
            <p className="tagline">
              Humanity was not destroyed.
              <br />
              <em>It was redesigned.</em>
            </p>
            <p className="hero-description">
              Five lives. One world on the edge of its next evolution.
            </p>
            <a className="status" href="#coming">
              <span className="status-dot" /> COMING SOON <Arrow />
            </a>
          </div>
          <a href="#world" className="scroll-cue">
            <span>SCROLL TO DESCEND</span>
            <i />
          </a>
          <span className="hero-index">
            01 — 08 <span> / </span> THE AGE OF DECANTUM
          </span>
        </section>
        </div>
        <section id="world" className="world section-pad">
          <div className="section-label">
            <span>02</span>
            <i /> THE WORLD
          </div>
          <div className="world-layout">
            <div className="world-copy reveal">
              <p className="eyebrow">A FUTURE ENGINEERED</p>
              <h2>
                The age
                <br />
                of <em>Decantum.</em>
              </h2>
              <p className="lead">
                When the old world could no longer make life, someone offered to
                make it better.
              </p>
              <p>
                After global war and a devastating fertility crisis, Blink
                Industries unveiled Project: The Next Ones. Its promise was
                simple: manufacture the successors humanity could no longer
                bring into the world. Its true cost remains behind the
                laboratory doors.
              </p>
              <p>
                Biology became a product. Consciousness became an experiment.
                And the line between saving humanity and replacing it
                disappeared.
              </p>
              <div className="world-stats">
                <span>
                  <b>2050</b>THE FERTILITY CRISIS
                </span>
                <span>
                  <b>2058</b>BLINK INDUSTRIES RISES
                </span>
                <span>
                  <b>05</b>INDEPENDENT LIVES
                </span>
              </div>
            </div>
            <figure className="lab-frame reveal">
              <Image
                src="/images/blink-lab.png"
                alt="Inside Blink Industries, rows of glass vessels hold experimental life in a vast laboratory."
                fill
                sizes="(max-width: 800px) 100vw, 55vw"
              />
              <figcaption>
                <span>BLINK INDUSTRIES</span>
                <span>PROJECT: THE NEXT ONES</span>
              </figcaption>
            </figure>
          </div>
        <div className="blink-identity reveal" aria-label="Blink Industries. Biological Life, Intelligence and Neural Kinetics. Engineering the future of existence.">
          <span className="blink-kicker">THE CORPORATION BEHIND PROJECT: THE NEXT ONES</span>
          <h3><span>B L I N K</span><small>INDUSTRIES</small></h3>
          <p className="blink-expansion">Biological Life, Intelligence &amp; Neural Kinetics</p>
          <p className="blink-tagline"><em>Engineering the future of existence.</em></p>
        </div>
          <div className="narrative reveal">
            <p className="eyebrow">A STORY WITHOUT A BEGINNING</p>
            <h3>
              One universe.
              <br />
              <em>Countless lives.</em>
            </h3>
            <div className="narrative-bottom">
              <p>
                Every new story begins in someone else’s skin. Five independent
                timelines unfold out of order, each beginning at a different
                turn. Investigations and puzzles uncover what came before.
                Survival is never promised. The lives you discover stay with
                you.
              </p>
              <blockquote>
                You do not choose who you become.
                <br />
                You do not choose where your story begins.
                <br />
                <em>You can only decide how your story ends.</em>
              </blockquote>
            </div>
          </div>
        </section>
      <section id="concept-art" className="concept-art section-pad" aria-labelledby="concept-art-title">
        <div className="section-label"><span>VISUAL STUDIES</span><i /> POSSIBLE GAME WORLDS</div>
        <div className="concept-art-heading">
          <h2 id="concept-art-title">Possible<br /><em>worlds.</em></h2>
          <p>AI-generated concept art exploring possible visual directions for Decantum. These images are early mood studies, not final in-game assets.</p>
        </div>
        <ConceptArtGallery />
      </section>
        <section id="protagonists" className="characters-intro">
          <div className="section-label">
            <span>03—07</span>
            <i /> THE PROTAGONISTS
          </div>
          <p>
            Five lives.
            <br />
            <em>Five ways to be human.</em>
          </p>
          <span>MEET THE ORIGINS</span>
        </section>
        {people.map((person, index) => (
          <section
            className={`character ${index % 2 ? "reverse" : ""}`}
            id={`character-${person.name.toLowerCase()}`}
            key={person.name}
            style={{ "--tint": person.tint } as React.CSSProperties}
          >
            <div className="portrait reveal">
              <Image
                src={`/images/${person.image}`}
                alt={`Portrait of ${person.name}`}
                fill
                sizes="(max-width: 760px) 100vw, 56vw"
              />
              <span className="portrait-number">
                D / {String(index + 1).padStart(2, "0")}
              </span>
              <span className="portrait-caption">
                ORIGINS — SUBJECT {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="character-copy reveal">
              <div className="section-label">
                <span>0{index + 3}</span>
                <i /> PROTAGONIST{" "}
                <b>{String(index + 1).padStart(2, "0")} / 05</b>
              </div>
              <p className="character-overline">
                CLASSIFICATION <span>{person.type}</span>
              </p>
              <h2>
                {person.name}
                <span>.</span>
              </h2>
              <div className="character-rule" />
              <p className="character-themes">{person.themes}</p>
              <p className="character-story">{person.text}</p>
              <a
                className="next-character"
                href={
                  index === 4
                    ? "#coming"
                    : `#character-${people[index + 1].name.toLowerCase()}`
                }
              >
                NEXT LIFE{" "}
                <span>
                  0{index === 4 ? 8 : index + 4} —{" "}
                  {index === 4
                    ? "THE END"
                    : people[index + 1].name.toUpperCase()}
                </span>
                <Arrow />
              </a>
            </div>
          </section>
        ))}
        <section id="coming" className="coming">
          <Image
            src="/images/decantum-city.png"
            alt="The distant lights of the Decantum city."
            fill
            sizes="100vw"
          />
          <div className="coming-shade" />
          <div className="coming-copy">
            <p className="eyebrow">
              <span /> THE STORY IS JUST BEGINNING
            </p>
            <a className="brand brand-large" href="#top" aria-label="Decantum home"><Image className="brand-emblem" src="/images/Decantum Biotech Iris Emblem.png" alt="" width={96} height={96} sizes="96px"/><span>DECANTUM</span></a>
            <p className="season">
              S E A S O N &nbsp; I <span>—</span> O R I G I N S
            </p>
            <h2>
              COMING
              <br />
              <em>SOON.</em>
            </h2>
            <p>One universe. Countless lives.</p>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand" href="#top" aria-label="Decantum home"><Image className="brand-emblem" src="/images/Decantum Biotech Iris Emblem.png" alt="" width={48} height={48} sizes="48px"/><span>DECANTUM</span></a>
        <span>HUMANITY, REIMAGINED.</span>
        <a href="#top">BACK TO TOP ↑</a>
        <small>© 2026 DECANTUM. ALL LIVES RESERVED.</small>
      </footer>
    </>
  );
}
