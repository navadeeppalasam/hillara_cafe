import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-coffee.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hillara Café ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 animate-fade-up">
          Penamaluru, Andhra Pradesh
        </p>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-foreground mb-6 animate-fade-up animate-delay-100">
          Hillara Café
        </h1>
        
        <p className="text-xl md:text-2xl font-serif italic text-foreground/80 mb-4 animate-fade-up animate-delay-200">
          Slow coffee. Calm conversations.
        </p>
        
        <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto mb-10 animate-fade-up animate-delay-300">
          A peaceful café experience in the heart of Vijayawada
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up animate-delay-400">
          <Button
            variant="default"
            size="lg"
            className="px-8 py-6 text-base"
            onClick={() => scrollToSection("menu")}
          >
            View Menu
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-6 text-base"
            onClick={() => scrollToSection("visit")}
          >
            Visit Us
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animate-delay-500">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-foreground/40 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
