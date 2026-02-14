import { MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const Location = () => {
  return (
    <section id="visit" className="section-padding bg-sage-light">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 animate-fade-up">
            Find Us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground animate-fade-up animate-delay-100">
            Visit Hillara
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <div className="aspect-square lg:aspect-[4/3] rounded-lg overflow-hidden bg-cream animate-fade-up animate-delay-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30609.516847767!2d80.6!3d16.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35f8c2c85e9e4d%3A0x4b4c4c4c4c4c4c4c!2sPenamaluru%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1704067200000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(20%) contrast(95%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hillara Café Location"
            />
          </div>

          {/* Info */}
          <div className="space-y-8 animate-fade-up animate-delay-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground mb-2">Address</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Hillara Café<br />
                  Penamaluru, Andhra Pradesh<br />
                  India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground mb-2">Hours</h3>
                <p className="text-muted-foreground">
                  Open Daily<br />
                  8:00 AM – 10:00 PM
                </p>
              </div>
            </div>

            <Button
              variant="default"
              size="lg"
              className="w-full sm:w-auto px-8 py-6 text-base gap-2"
              onClick={() => window.open("https://maps.google.com/?q=Penamaluru,Andhra+Pradesh", "_blank")}
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
