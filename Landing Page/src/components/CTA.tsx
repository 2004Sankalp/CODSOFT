import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function CTA() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* CTA Card */}
          <div className="relative rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-8 md:p-12 overflow-hidden shadow-2xl">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
            
            {/* Content */}
            <div className="relative z-10 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white">
                Ready to Get Started?
              </h2>
              
              <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
                Join thousands of satisfied customers and take your business to the next level today.
              </p>

              {/* Email Signup Form */}
              <div className="max-w-md mx-auto pt-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-white/95 border-0 h-12 rounded-full text-foreground placeholder:text-muted-foreground"
                  />
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="rounded-full whitespace-nowrap group h-12"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
                <p className="text-white/70 text-sm mt-4">
                  No credit card required. Start your free trial today.
                </p>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-8 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">10,000+</div>
                  <div className="text-sm text-white/80">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">4.9/5</div>
                  <div className="text-sm text-white/80">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-sm text-white/80">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
