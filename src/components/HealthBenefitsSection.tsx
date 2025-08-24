import { CheckCircle } from "lucide-react";
import traditionalPotImage from "@/assets/traditional-ghee-pot.jpg";

const benefits = [
  "হজমে সহায়ক ও রোগ প্রতিরোধ ক্ষমতা বাড়ায়",
  "মস্তিষ্ক ও চোখের জন্য উপকারী",
  "শরীরকে শক্তি ও পুষ্টি যোগায়",
  "চুল ও ত্বকের জন্য প্রাকৃতিক কেয়ার"
];

const HealthBenefitsSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="shadow-hero rounded-2xl overflow-hidden">
              <img 
                src={traditionalPotImage}
                alt="ঐতিহ্যবাহী ঘি" 
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-golden/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-golden/30 rounded-full blur-lg"></div>
          </div>
          
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
                খাঁটি ঘি খাওয়ার স্বাস্থ্য উপকারিতা
              </h2>
              <div className="w-24 h-1 bg-golden rounded-full"></div>
            </div>
            
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-golden rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <p className="font-bengali text-lg text-gray-700 leading-relaxed">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="bg-light-beige/50 p-6 rounded-xl border-l-4 border-golden">
              <p className="font-bengali text-dark-brown font-medium italic">
                "আয়ুর্বেদ শাস্ত্র অনুযায়ী, খাঁটি গরুর ঘি হল একটি সম্পূর্ণ খাদ্য যা শরীর ও মনের সুস্থতার জন্য অত্যন্ত গুরুত্বপূর্ণ।"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthBenefitsSection;