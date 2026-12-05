
import { useEffect, useRef, useState } from "react";
import image from "../../assets/Home/Golden Hour Container Port Operations.png";

const OurStory = () => {
  const sectionRef = useRef(null);
  const counterRef = useRef(null);
  const timerRef = useRef(null);

  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);

        if (entry.isIntersecting) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }

          let current = 0;
          const target = 10;
          const duration = 1000;
          const stepTime = duration / target;

          setCount(0);

          timerRef.current = setInterval(() => {
            current += 1;
            setCount(current);

            if (current >= target) {
              clearInterval(timerRef.current);
              timerRef.current = null;
            }
          }, stepTime);
        } else {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }

          setCount(0);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();

      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white px-3 py-0 sm:px-4 md:px-6 lg:px-8"
    >
      <style>{`
        @keyframes slideFromLeft {
          from {
            opacity: 0;
            transform: translateX(-55px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideFromRight {
          from {
            opacity: 0;
            transform: translateX(55px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideFromBottom {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .story-heading {
          opacity: 0;
        }

        .story-heading.is-visible {
          animation: slideFromLeft 0.8s ease-out forwards;
        }

        .story-line {
          opacity: 0;
        }

        .story-line.is-visible {
          animation: slideFromLeft 0.75s ease-out forwards;
        }

        .story-image {
          opacity: 0;
        }

        .story-image.is-visible {
          animation: slideFromRight 1s ease-out forwards;
        }

        .story-counter {
          opacity: 0;
        }

        .story-counter.is-visible {
          animation: slideFromBottom 0.7s ease-out 0.5s forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .story-heading,
          .story-line,
          .story-image,
          .story-counter {
            opacity: 1;
            animation: none !important;
            transform: none;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl">
        <div className="grid w-full grid-cols-1 items-stretch gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-16">

          {/* LEFT CONTENT */}
          <div className="flex w-full min-w-0 flex-col justify-center">

            {/* Heading */}
            <h2
              className={`story-heading ${
                isVisible ? "is-visible" : ""
              } text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-3xl lg:text-3xl xl:text-4xl`}
            >
              GET TO{" "}
              <span className="text-blue-700">
                KNOW US
              </span>
            </h2>

            {/* Paragraphs */}
            <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600 sm:mt-6 sm:space-y-5 sm:text-base sm:leading-7 lg:text-[15px] xl:text-base">

              <p
                style={{ animationDelay: "0.15s" }}
                className={`story-line ${
                  isVisible ? "is-visible" : ""
                }`}
              >
                <strong className="font-semibold text-slate-800">
                  Front Line BD
                </strong>{" "}
                is a trusted Bangladeshi company specializing in
                high-quality garments accessories. We provide a
                wide range of accessories including zippers,
                buttons, labels, threads, and other essential
                components to the garment manufacturing industry.
              </p>

              <p
                style={{ animationDelay: "0.35s" }}
                className={`story-line ${
                  isVisible ? "is-visible" : ""
                }`}
              >
                Our dedicated team ensures timely supply and
                quality control to meet the demanding standards
                of global apparel brands. With strong logistics
                support and sourcing expertise, we help
                manufacturers streamline their production
                processes and maintain consistent quality.
              </p>

              <p
                style={{ animationDelay: "0.55s" }}
                className={`story-line ${
                  isVisible ? "is-visible" : ""
                }`}
              >
                Our expertise includes{" "}
                <strong className="font-semibold text-slate-800">
                  quality inspection, vendor management, and
                  customized solutions
                </strong>{" "}
                tailored to our clients’ needs, ensuring
                satisfaction and long-term partnership.
              </p>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex w-full min-w-0">

            <div className="flex h-full w-full flex-col overflow-hidden shadow-lg">

              {/* Image */}
              <div
                className={`story-image ${
                  isVisible ? "is-visible" : ""
                } group relative min-h-[250px] flex-1 overflow-hidden sm:min-h-[320px] md:min-h-[350px]`}
              >
                <img
                  src={image}
                  alt="Front Line BD - Port Operations and Global Logistics"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Blue + Cyan Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700/20 via-cyan-500/10 to-blue-900/20 mix-blend-multiply" />

                {/* Bottom Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 via-transparent to-cyan-400/10" />
              </div>

              {/* Experience Counter */}
              <div
                ref={counterRef}
                className={`story-counter ${
                  isVisible ? "is-visible" : ""
                } flex min-h-[110px] w-full shrink-0 flex-col items-center justify-center bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 px-4 py-5 text-center sm:min-h-[120px] md:min-h-[125px]`}
              >
                <div className="text-3xl font-black leading-none tracking-tight text-white sm:text-4xl md:text-5xl">
                  {count}+
                </div>

                <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:text-xs md:text-sm">
                  Years of Experience
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;
