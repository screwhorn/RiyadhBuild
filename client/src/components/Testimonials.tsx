import { Card, CardContent } from "@/components/ui/card";
import { Star, User } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Ahmed Al-Rashid",
      position: "Property Manager, Riyadh Mall",
      content: "Al-Bina Construction exceeded our expectations with their professional plumbing services. The team was punctual, efficient, and delivered exceptional quality work.",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah Al-Mahmoud",
      position: "Facilities Director, Tech Solutions Inc.",
      content: "Outstanding electrical work for our office building. Their attention to detail and commitment to safety standards is truly commendable. Highly recommended!",
      rating: 5
    },
    {
      id: 3,
      name: "Omar Al-Fahad",
      position: "Project Manager, Green Valley Development",
      content: "Reliable transportation services that kept our construction project on schedule. Professional team with excellent coordination and communication.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white shadow-sm" data-testid={`testimonial-${testimonial.id}`}>
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star key={index} className="text-yellow-400 fill-current" size={16} />
                  ))}
                </div>
                <p className="text-gray-600 mb-6">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
                    <User className="text-gray-600" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
