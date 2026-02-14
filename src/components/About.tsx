const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-sage-foreground mb-4 animate-fade-up">
          Our Story
        </p>
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-8 animate-fade-up animate-delay-100">
          A Calm Corner
        </h2>

        <div className="max-w-2xl mx-auto">
          <p className="text-lg md:text-xl leading-relaxed text-muted-foreground animate-fade-up animate-delay-200">
            Hillara Café is a calm corner in Vijayawada where handcrafted coffee, 
            fresh bakes, and peaceful vibes come together. A place to slow down, 
            sip mindfully, and feel at home.
          </p>
        </div>

        {/* Decorative Element */}
        <div className="flex items-center justify-center gap-4 mt-12 animate-fade-up animate-delay-300">
          <div className="w-12 h-px bg-border" />
          <div className="w-2 h-2 rounded-full bg-sage" />
          <div className="w-12 h-px bg-border" />
        </div>
      </div>
    </section>
  );
};

export default About;
