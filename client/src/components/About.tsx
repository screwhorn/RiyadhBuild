import { Button } from "@/components/ui/button";
import { Award, Download } from "lucide-react";

export default function About() {
  const stats = [
    { value: "150+", label: "Projects Completed" },
    { value: "9", label: "Years of Experience" },
    { value: "50+", label: "Expert Professionals" },
    { value: "100%", label: "Client Satisfaction" }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Building Excellence Since 2015
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Al-Bina Construction has been at the forefront of Riyadh's construction industry, 
              delivering exceptional quality and innovative solutions across residential, commercial, 
              and infrastructure projects.
            </p>
            <p className="text-gray-600 mb-8">
              Our commitment to excellence, safety, and customer satisfaction has made us the 
              preferred choice for clients seeking reliable construction services in the Kingdom.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center" data-testid={`stat-${index}`}>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-accent text-white hover:bg-orange-600"
                data-testid="button-certifications"
              >
                <Award size={16} className="mr-2" />
                View Certifications
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                data-testid="button-profile"
              >
                <Download size={16} className="mr-2" />
                Company Profile
              </Button>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000" 
              alt="Professional construction team at work"
              className="rounded-xl shadow-lg w-full"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl max-w-xs">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <Award className="text-white" size={20} />
                </div>
                <div>
                  <div className="font-bold text-gray-900">ISO 9001:2015</div>
                  <div className="text-sm text-gray-600">Quality Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
