import { Check } from "lucide-react";
import { Button } from "./ui/button";

export function About() {
  const benefits = [
    "Increase productivity by 10x",
    "Save time with automation",
    "Scale your business effortlessly",
    "Get 24/7 expert support",
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/30 to-primary/10 border-4 border-primary/20 overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="About us"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-card border-2 border-border rounded-2xl p-6 shadow-xl">
                <div className="text-3xl font-bold text-primary mb-1">5 Years</div>
                <div className="text-sm text-muted-foreground">of Excellence</div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full">
              About Us
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl">
              Empowering Businesses to <span className="text-primary">Thrive</span>
            </h2>
            
            <p className="text-muted-foreground text-lg">
              We're dedicated to providing innovative solutions that help businesses grow and succeed 
              in the digital age. Our platform combines powerful tools with intuitive design to make 
              technology accessible to everyone.
            </p>

            <p className="text-muted-foreground">
              Since 2020, we've helped thousands of companies transform their operations and achieve 
              their goals. Join our community and experience the difference.
            </p>

            {/* Benefits List */}
            <div className="space-y-3 pt-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button size="lg" className="rounded-full">
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
