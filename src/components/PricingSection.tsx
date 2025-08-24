import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import gheeJarImage from "@/assets/ghee-jar-product.jpg";

const packages = [
  {
    name: "ছোট প্যাকেজ",
    weight: "250gm",
    price: "৪৯৫",
    originalPrice: "৫৫০",
    popular: false,
    savings: "৫৫ টাকা সাশ্রয়"
  },
  {
    name: "মিডিয়াম প্যাকেজ", 
    weight: "500gm",
    price: "৯৫০",
    originalPrice: "১১০০",
    popular: true,
    savings: "১৫০ টাকা সাশ্রয়"
  },
  {
    name: "ফ্যামিলি প্যাক",
    weight: "1kg",
    price: "১৭৫০",
    originalPrice: "২০০০",
    popular: false,
    savings: "২৫০ টাকা সাশ্রয়"
  }
];

const PricingSection = () => {
  return (
    <section className="py-20 bg-light-beige/30">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
            আমাদের প্যাকেজ সমূহ
          </h2>
          <p className="font-bengali text-lg text-gray-600 mb-4">
            আপনার পরিবারের প্রয়োজন অনুযায়ী বেছে নিন
          </p>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`relative shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-none ${
                pkg.popular ? 'ring-2 ring-golden' : ''
              }`}
            >
              {pkg.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-golden text-dark-brown font-bengali font-semibold px-4 py-1">
                  সবচেয়ে জনপ্রিয়
                </Badge>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src={gheeJarImage} 
                    alt={`${pkg.weight} ঘি`}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h3 className="font-bengali font-bold text-xl text-dark-brown mb-2">
                  {pkg.name}
                </h3>
                
                <div className="text-center">
                  <span className="font-bengali text-3xl font-bold text-golden">
                    ৳{pkg.price}
                  </span>
                  <span className="font-bengali text-lg text-gray-500 line-through ml-2">
                    ৳{pkg.originalPrice}
                  </span>
                </div>
                
                <p className="font-bengali text-lg text-dark-brown font-medium">
                  {pkg.weight} জার
                </p>
              </CardHeader>
              
              <CardContent className="text-center">
                <div className="bg-light-beige/50 p-3 rounded-lg mb-4">
                  <p className="font-bengali text-sm text-green-600 font-medium">
                    {pkg.savings}
                  </p>
                </div>
                
                <Button 
                  className="w-full bg-golden hover:bg-golden/90 text-dark-brown font-bengali font-semibold py-3 rounded-xl shadow-button transition-all duration-300 hover:scale-105"
                >
                  👉 অর্ডার করুন
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="font-bengali text-lg text-gray-600 mb-4">
            📞 অর্ডার করতে কল করুন: <span className="text-golden font-semibold">০১৭xxxxxxxx</span>
          </p>
          <p className="font-bengali text-sm text-gray-500">
            💳 ক্যাশ অন ডেলিভারি সুবিধা উপলব্ধ
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;