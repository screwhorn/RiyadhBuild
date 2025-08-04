import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowRight } from "lucide-react";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");

  const portfolioItems = [
    {
      id: 1,
      title: "Riyadh Business Center",
      description: "Complete electrical and plumbing installation for 15-story commercial complex.",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      completed: "March 2024",
      badgeColor: "bg-primary"
    },
    {
      id: 2,
      title: "Al-Nakheel Villas",
      description: "Full construction services for luxury residential compound with 24 villas.",
      category: "residential",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      completed: "January 2024",
      badgeColor: "bg-green-600"
    },
    {
      id: 3,
      title: "King Fahd Road Expansion",
      description: "Transportation and logistics support for major road infrastructure project.",
      category: "infrastructure",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      completed: "December 2023",
      badgeColor: "bg-yellow-600"
    },
    {
      id: 4,
      title: "Al-Rajhi Shopping Mall",
      description: "Complete MEP services for large-scale retail and entertainment complex.",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      completed: "October 2023",
      badgeColor: "bg-primary"
    },
    {
      id: 5,
      title: "Green Park Apartments",
      description: "Sustainable residential development with advanced electrical and plumbing systems.",
      category: "residential",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      completed: "September 2023",
      badgeColor: "bg-green-600"
    },
    {
      id: 6,
      title: "SABIC Industrial Complex",
      description: "Heavy-duty electrical installations and material transportation services.",
      category: "infrastructure",
      image: "https://images.unsplash.com/photo-1581092918484-8313ada2c7b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      completed: "August 2023",
      badgeColor: "bg-yellow-600"
    }
  ];

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "commercial", label: "Commercial" },
    { id: "residential", label: "Residential" },
    { id: "infrastructure", label: "Infrastructure" }
  ];

  const filteredItems = activeFilter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our successful projects across Riyadh, showcasing our expertise in construction, 
            renovation, and infrastructure development.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                variant={activeFilter === filter.id ? "default" : "secondary"}
                className={`px-6 py-2 font-medium ${
                  activeFilter === filter.id 
                    ? "bg-primary text-white" 
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
                data-testid={`filter-${filter.id}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card 
              key={item.id} 
              className="group bg-white shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300"
              data-testid={`portfolio-item-${item.id}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <Badge className={`${item.badgeColor} text-white text-xs mb-3`}>
                  {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                </Badge>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Completed: {item.completed}</span>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-accent p-0">
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            className="bg-primary text-white hover:bg-blue-700 px-8 py-3"
            data-testid="button-view-all"
          >
            View All Projects <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
