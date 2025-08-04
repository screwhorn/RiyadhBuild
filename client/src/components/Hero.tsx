import { Button } from "@/components/ui/button";
import { Phone, Play } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="absolute inset-0 bg-gray-900 bg-opacity-70" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Building Riyadh's <span className="text-accent">Future</span> with Professional Excellence
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl">
            Leading construction services in Riyadh with expertise in plumbing, electrical work, and transportation. 
            Your trusted partner for quality construction solutions since 2015.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-accent text-white hover:bg-orange-600 px-8 py-4"
              data-testid="button-quote"
            >
              <Phone size={20} className="mr-2" />
              Get Free Quote
            </Button>
            <Button 
              onClick={scrollToPortfolio}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 transition-all duration-300"
              data-testid="button-portfolio"
            >
              <Play size={20} className="mr-2" />
              View Our Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
