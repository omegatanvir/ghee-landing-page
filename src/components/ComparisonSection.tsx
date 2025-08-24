import { Check, X } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const comparisonData = [
  {
    feature: "১০০% প্রাকৃতিক",
    ourGhee: true,
    marketGhee: false
  },
  {
    feature: "কোনো রাসায়নিক নেই",
    ourGhee: true,
    marketGhee: false
  },
  {
    feature: "ঐতিহ্যবাহী পদ্ধতিতে তৈরি",
    ourGhee: true,
    marketGhee: false
  },
  {
    feature: "খাঁটি ঘ্রাণ ও স্বাদ",
    ourGhee: true,
    marketGhee: false
  },
  {
    feature: "দীর্ঘ সংরক্ষণক্ষম",
    ourGhee: true,
    marketGhee: false
  },
  {
    feature: "স্বাস্থ্যকর উপাদান",
    ourGhee: true,
    marketGhee: false
  }
];

const ComparisonSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-16">
          <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
            আমাদের ঘি বনাম বাজারের অন্যান্য ঘি
          </h2>
          <p className="font-bengali text-lg text-gray-600 mb-4">
            পার্থক্য দেখুন এবং সঠিক সিদ্ধান্ত নিন
          </p>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>

        <Card className="shadow-card border-none overflow-hidden">
          <CardHeader className="bg-light-beige/50">
            <div className="grid grid-cols-3 gap-4">
              <div></div>
              <div className="text-center">
                <h3 className="font-bengali font-bold text-xl text-golden">
                  আমাদের ঘি
                </h3>
              </div>
              <div className="text-center">
                <h3 className="font-bengali font-bold text-xl text-gray-600">
                  সাধারণ বাজারের ঘি
                </h3>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {comparisonData.map((item, index) => (
              <div 
                key={index}
                className={`grid grid-cols-3 gap-4 p-4 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-light-beige/20'
                }`}
              >
                <div className="flex items-center">
                  <span className="font-bengali font-medium text-dark-brown">
                    {item.feature}
                  </span>
                </div>
                
                <div className="flex items-center justify-center">
                  {item.ourGhee ? (
                    <div className="flex items-center space-x-2">
                      <Check className="w-6 h-6 text-green-500" />
                      <span className="font-bengali text-green-600 font-semibold">হ্যাঁ</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <X className="w-6 h-6 text-red-500" />
                      <span className="font-bengali text-red-600 font-semibold">না</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-center">
                  {item.marketGhee ? (
                    <div className="flex items-center space-x-2">
                      <Check className="w-6 h-6 text-green-500" />
                      <span className="font-bengali text-green-600 font-semibold">হ্যাঁ</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <X className="w-6 h-6 text-red-500" />
                      <span className="font-bengali text-red-600 font-semibold">না</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="text-center mt-12">
          <div className="bg-golden/10 p-6 rounded-xl max-w-2xl mx-auto">
            <p className="font-bengali text-lg text-dark-brown font-medium">
              💡 <strong>মনে রাখবেন:</strong> স্বাস্থ্য ও পুষ্টির জন্য সবসময় খাঁটি এবং প্রাকৃতিক পণ্য বেছে নিন। 
              আমাদের ঘি আপনার পরিবারের জন্য নিরাপদ ও উপকারী।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;