import React, { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "../../styles/counter.css";

const counterItems = [
  { value: 1200, suffix: "+", label: "Happy Customers" },
  { value: 350, suffix: "+", label: "Custom Designs" },
  { value: 18, suffix: "+", label: "Years of Trust" },
  { value: 24, suffix: "/7", label: "Support" },
];

const START_VALUE = 1;

const Counter = () => {
  const sectionRef = useRef(null);
  const numberRefs = useRef([]);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const section = sectionRef.current;
    const gsap = window.gsap;
    const rafIds = [];
    let gsapCtx;

    if (!section) return undefined;

    const fallbackCount = (node, target, suffix) => {
      const duration = 1800;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(START_VALUE + (target - START_VALUE) * progress);
        node.textContent = `${value}${suffix}`;

        if (progress < 1) {
          const id = window.requestAnimationFrame(tick);
          rafIds.push(id);
        }
      };

      const id = window.requestAnimationFrame(tick);
      rafIds.push(id);
    };

    const startAnimation = () => {
      if (!gsap) {
        numberRefs.current.forEach((node, index) => {
          if (!node) return;
          fallbackCount(node, counterItems[index].value, counterItems[index].suffix);
        });
        return;
      }

      gsapCtx = gsap.context(() => {
        gsap.fromTo(
          ".counter-card",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            onComplete: () => {
              gsap.set(".counter-card", { clearProps: "transform,opacity" });
            },
          }
        );

        numberRefs.current.forEach((node, index) => {
          if (!node) return;

          const target = counterItems[index].value;
          const counter = { value: START_VALUE };

          gsap.to(counter, {
            value: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              node.textContent = `${Math.floor(counter.value)}${counterItems[index].suffix}`;
            },
          });
        });
      }, section);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      rafIds.forEach((id) => window.cancelAnimationFrame(id));
      if (gsapCtx) {
        gsapCtx.revert();
      }
    };
  }, []);

  return (
    <section className="home-section counter-section" ref={sectionRef}>
      <div className="counter-content">
        <div className="counter-head">
          <div>
            {/* <p className="counter-kicker">Kalash Jewellers</p> */}
            <h2>Crafting Timeless Memories in Gold & Diamonds</h2>
          </div>
          {/* <button
            type="button"
            className="counter-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
          </button> */}
        </div>

        <p className="counter-description">
          Har piece mein quality, trust, aur elegant finishing ka vaada hai. Yeh
          numbers hamari journey aur customer satisfaction ko dikhate hain.
        </p>

        <div className="counter-grid">
          {counterItems.map((item, index) => (
            <div className="counter-card" key={item.label} data-cursor="hover">
              <strong
                className="counter-number"
                ref={(el) => {
                  numberRefs.current[index] = el;
                }}
              >
                {START_VALUE}
                {item.suffix}
              </strong>
              <span className="counter-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Counter;
