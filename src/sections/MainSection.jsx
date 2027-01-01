import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { FiArrowUpRight } from "react-icons/fi";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/NavBar";
import headerImage from "../assets/images/headerimage.jpg";
import { useScrollNavigation } from "../animated/scrollNavigation";
import "./MainSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function MainSection() {
  const sceneRef = useRef(null);
  const scrollToSection = useScrollNavigation();

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(scene);
      const rows = select(".hero-row");
      const art = select(".hero-art");
      const artImage = select(".hero-art__image");
      const meta = select(".hero-meta");

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from(art, { scale: 1.35, opacity: 0, duration: 1.25 }, 0)
        .from(artImage, { scale: 1.16, duration: 1.35 }, 0)
        .from(rows, { yPercent: 110, opacity: 0, duration: 0.92, stagger: 0.12 }, 0.25)
        .from(meta, { y: 14, opacity: 0, duration: 0.6 }, 0.9);

      // Scroll and pointer transforms live on separate nested elements.
      const scroll = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      scroll.to(select(".hero-art-scroll"), { y: 75, scale: 0.88, ease: "none" }, 0)
        .to(select(".hero-title-scroll"), { y: -65, opacity: 0.25, ease: "none" }, 0)
        .to(select(".hero-meta-scroll"), { opacity: 0, y: -20, ease: "none" }, 0);

      // Pointer parallax is enabled only for precise desktop pointers.
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
      const layers = [
        { element: artImage[0], depth: -18 },
        ...select(".hero-letter-layer").map((element, i) => ({
          element,
          depth: [14, -23, 30][i],
        })),
      ].map(({ element, depth }) => ({
        depth,
        x: gsap.quickTo(element, "x", { duration: 0.65, ease: "power3.out" }),
        y: gsap.quickTo(element, "y", { duration: 0.65, ease: "power3.out" }),
      }));

      const move = (event) => {
        if (!fine.matches || event.pointerType !== "mouse") return;
        const bounds = scene.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
        layers.forEach(layer => {
          layer.x(x * layer.depth);
          layer.y(y * layer.depth * 0.55);
        });
      };
      const reset = () => layers.forEach(layer => { layer.x(0); layer.y(0); });
      scene.addEventListener("pointermove", move, { passive: true });
      scene.addEventListener("pointerleave", reset);
      fine.addEventListener("change", reset);

      return () => {
        scene.removeEventListener("pointermove", move);
        scene.removeEventListener("pointerleave", reset);
        fine.removeEventListener("change", reset);
      };
    }, scene);

    return () => media.revert();
  }, []);

  return (
    <div className="portfolio-hero font-poppins">
      <header className="portfolio-hero__nav"><Navbar /></header>
      <div className="hero-scene" ref={sceneRef}>
        <div className="hero-art-scroll" aria-hidden="true">
          <div className="hero-art">
            <div className="hero-art__image" style={{ backgroundImage: `url(${headerImage})` }} />
          </div>
        </div>
        <div className="hero-title-scroll">
          <h1 className="hero-title">
            <span className="hero-row-mask"><span className="hero-row"><span className="hero-letter-layer">HEY I&apos;M ANSH</span></span></span>
            <span className="hero-row-mask" aria-hidden="true"><span className="hero-row hero-row--outline"><span className="hero-letter-layer">HEY I&apos;M ANSH</span></span></span>
            <span className="hero-row-mask" aria-hidden="true"><span className="hero-row hero-row--muted"><span className="hero-letter-layer">HEY I&apos;M ANSH</span></span></span>
          </h1>
        </div>
        <div className="hero-meta-scroll">
          <div className="hero-meta">
            <div className="hero-role"><p>Frontend developer <span>&amp;</span> UI/UX designer</p><button className="hero-work-link" onClick={() => scrollToSection("projects")}>Explore my work <FiArrowUpRight aria-hidden="true" /></button></div>
            <button className="hero-scroll" onClick={() => scrollToSection("motto")} aria-label="Scroll to introduction">
              <span>Scroll down</span><span className="hero-scroll__line" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
