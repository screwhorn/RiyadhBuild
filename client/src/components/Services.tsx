import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wrench, Zap, Truck, Check, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Wrench className="text-white text-2xl" size={24} />,
      title: "Plumbing Services",
      description: "Complete plumbing solutions including installation, maintenance, and emergency repairs. From residential to commercial projects with certified professionals.",
      features: ["Pipe Installation & Repair", "Fixture Installation", "Emergency Services"],
      image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      icon: <Zap className="text-white text-2xl" size={24} />,
      title: "Electrical Work",
      description: "Professional electrical installations and maintenance services. Licensed electricians ensuring safety and compliance with Saudi electrical standards.",
      features: ["Wiring & Installations", "Panel Upgrades", "Safety Inspections"],
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      icon: <Truck className="text-white text-2xl" size={24} />,
      title: "Transportation",
      description: "Comprehensive transportation solutions for construction materials and equipment. Reliable logistics support for projects of all sizes across Riyadh.",
      features: ["Material Transport", "Equipment Delivery", "Site Logistics"],
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Core Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We specialize in three essential construction services, delivering exceptional quality 
            and reliability across all projects in Riyadh and surrounding areas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group bg-gray-50 border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover-lift">
              <CardContent className="p-8">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />
                <div className="bg-primary w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="text-green-600 mr-2" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="ghost" 
                  className="text-primary font-semibold hover:text-accent p-0"
                  data-testid={`button-learn-more-${index}`}
                >
                  Learn More <ArrowRight className="ml-2" size={16} />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
