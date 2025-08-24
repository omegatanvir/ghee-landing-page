import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    text: "আমি খাঁটি ঘি খুঁজছিলাম অনেকদিন, অবশেষে এই ব্র্যান্ডের ঘি খেয়ে বুঝলাম আসল ঘি কাকে বলে। স্বাদ ও ঘ্রাণ অসাধারণ।",
    name: "রফিক",
    designation: "ব্যবসায়ী"
  },
  {
    text: "আমার পরিবারের সবাই এই ঘি খায়। স্বাস্থ্যের জন্য খুবই উপকারী। রান্নায় ব্যবহার করলে খাবারের স্বাদ দ্বিগুণ হয়ে যায়।",
    name: "ফাতেমা",
    designation: "গৃহিণী"
  },
  {
    text: "বাচ্চাদের জন্য খুবই ভালো। হজমের সমস্যা কমে গেছে। এখন নিয়মিত এই ঘি ব্যবহার করি।",
    name: "করিম উদ্দিন",
    designation: "সরকারি চাকুরী"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-light-beige/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
            গ্রাহকদের মতামত
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-none">
              <CardContent className="p-6">
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-golden mb-4" />
                  <p className="font-bengali text-gray-700 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </div>
                
                <div className="border-t pt-4">
                  <p className="font-bengali font-semibold text-dark-brown">
                    {testimonial.name}
                  </p>
                  <p className="font-bengali text-sm text-golden">
                    {testimonial.designation}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;