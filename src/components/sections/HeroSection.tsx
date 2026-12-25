import { site } from "@/data/site";
export function HeroSection() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-var(--header-height,var(--hero-header-fallback)))] max-w-6xl flex-col justify-end px-6 pb-20">
      <h1
        data-parallax="-1"
        data-parallax-hero=""
        data-parallax-fade="header"
        className="fade-in font-display text-[22vw] font-extralight leading-[0.8] tracking-[-0.06em] md:text-[14rem]"
        onAnimationEnd={(e) => {
          e.currentTarget.classList.remove("fade-in");
          window.dispatchEvent(new Event("scroll"));
        }}
      >
        {site.hero.title}
      </h1>
      <div data-parallax="-0.6" data-parallax-hero="" data-parallax-fade="0.3">
        <p className="fade-rise mt-6 pl-2 text-xs uppercase tracking-[0.3em] text-muted-foreground sm:pl-5">
          {site.hero.intro}{" "}
          <span className="block font-bold text-primary-text sm:inline">{site.name}</span>
        </p>
      </div>
      <div data-parallax="-0.25" data-parallax-hero="" data-parallax-fade="0.5">
        <p
          className="hero-body fade-rise mt-10 max-w-xl pl-2 text-lg font-light text-muted-foreground sm:pl-5"
         
        >
          {site.hero.body}
        </p>
      </div>
    </section>
  );
}
