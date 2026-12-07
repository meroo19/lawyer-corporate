import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Image background (load zoom-in) - place an image at `public/hero.jpeg` */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform animate-zoom-only"
        style={{ backgroundImage: "url('/wall 2.jpg')" }}
      />

      {/* Gradient tint + animated accent overlay for legibility (darker) */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-navy-dark/90 via-navy-medium/85 to-background/75" /> */}
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(214_95%_50%_/_0.22),transparent_50%)]" />

      <div className="container relative  z-10 px-6 md:px-12 mx-auto">
        <div className="max-w-4xl mx-auto  text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold  mb-6 text-gray-200 animate-fade-in-up">
            Excellence in
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text  text-gray-300">
              Corporate Law
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Trusted legal counsel for Fortune 500 companies and industry leaders.
            We deliver strategic solutions with unmatched expertise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400 text-gray-400">
            <Button
              size="lg"
              className="group bg-gradient-to-r from-blue-900 to-gray-800 bg-[length:200%_100%] bg-left group-hover:bg-right hover:from-slate-900 hover:to-blue-700 transition-all duration-700 hover:shadow-2xl shadow-[0_0_30px_rgba(59,130,246,0.3)] text-primary-foreground">
              Schedule Consultation
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-1000 group-hover:translate-x-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:bg-[#b8a991]  hover:border-transparent text-foreground transition-colors duration-700 hover:shadow-xl">
              Our Expertise
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator (clickable) */}
      <button
        type="button"
        aria-label="Scroll to next section"
        onClick={() => {
          const current = document.getElementById("home");
          if (current) {
            const next = current.nextElementSibling as HTMLElement | null;
            if (next) {
              next.scrollIntoView({ behavior: "smooth" });
              return;
            }
          }
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary/50 rounded-full animate-pulse" />
        </div>
      </button>
    </section>
  );
};

export default Hero;
