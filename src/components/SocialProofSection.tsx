import { Users, Star, Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    icon: Users,
    number: "১০,০০০+",
    label: "সন্তুষ্ট গ্রাহক",
    description: "সারাদেশে"
  },
  {
    icon: Star,
    number: "৪.৯/৫",
    label: "গড় রেটিং",
    description: "গ্রাহক পর্যালোচনা"
  },
  {
    icon: Package,
    number: "৫০০০+",
    label: "কেজি বিক্রিত",
    description: "গত ৬ মাসে"
  }
];

const SocialProofSection = () => {
  return (
    <section className="py-20 bg-golden/5">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
            আমাদের সাফল্যের গল্প
          </h2>
          <p className="font-bengali text-lg text-gray-600 mb-4">
            হাজারো পরিবারের বিশ্বাস ও ভালোবাসা
          </p>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <Card 
              key={index}
              className="text-center shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-none"
            >
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-golden/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-10 h-10 text-golden" />
                </div>
                
                <div className="mb-4">
                  <div className="text-4xl font-bold text-dark-brown mb-2">
                    {stat.number}
                  </div>
                  <h3 className="font-bengali font-semibold text-xl text-golden mb-2">
                    {stat.label}
                  </h3>
                  <p className="font-bengali text-gray-600">
                    {stat.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-card max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center items-center gap-8 mb-6">
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-6 h-6 text-golden fill-current" />
                  ))}
                </div>
                <span className="font-bengali font-semibold text-dark-brown">৪.৯ রেটিং</span>
              </div>
              
              <div className="h-8 w-px bg-gray-300 hidden md:block"></div>
              
              <div className="font-bengali text-dark-brown">
                <span className="font-semibold">৯৮%</span> গ্রাহক পুনরায় কিনেছেন
              </div>
              
              <div className="h-8 w-px bg-gray-300 hidden md:block"></div>
              
              <div className="font-bengali text-dark-brown">
                <span className="font-semibold">২৪/৭</span> কাস্টমার সাপোর্ট
              </div>
            </div>
            
            <p className="font-bengali text-lg text-gray-700 italic">
              "আমাদের প্রতিটি গ্রাহকের সন্তুষ্টিই আমাদের প্রথম অগ্রাধিকার। 
              আপনার পরিবারের স্বাস্থ্য ও পুষ্টির জন্য আমরা প্রতিজ্ঞাবদ্ধ।"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;