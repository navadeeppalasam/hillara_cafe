import atmosphereOne from "@/assets/atmosphere-1.jpg";
import atmosphereTwo from "@/assets/atmosphere-2.jpg";
import atmosphereThree from "@/assets/atmosphere-3.jpg";

const atmosphereImages = [
  {
    src: atmosphereOne,
    caption: "Designed for calm",
  },
  {
    src: atmosphereTwo,
    caption: "A pause from the city",
  },
  {
    src: atmosphereThree,
    caption: "Your everyday escape",
  },
];

const Atmosphere = () => {
  return (
    <section id="atmosphere" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 animate-fade-up">
            The Space
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground animate-fade-up animate-delay-100">
            Our Atmosphere
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {atmosphereImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-[4/5] animate-fade-up"
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 text-cream font-serif text-lg italic">
                "{image.caption}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Atmosphere;
