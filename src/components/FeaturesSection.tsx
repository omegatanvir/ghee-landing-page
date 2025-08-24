import { CheckCircle, Leaf, Heart, Star } from "lucide-react";

const features = [
  {
    icon: CheckCircle,
    title: "১০০% খাঁটি গরুর দুধ থেকে তৈরি",
    description: "কোনো মিশ্রণ নেই, শুধু খাঁটি গরুর দুধ"
  },
  {
    icon: Leaf,
    title: "কোনো রাসায়নিক বা প্রিজারভেটিভ নেই",
    description: "সম্পূর্ণ প্রাকৃতিক ও নিরাপদ"
  },
  {
    icon: Heart,
    title: "স্বাদে অনন্য, ঘ্রাণে খাঁটি",
    description: "ঐতিহ্যবাহী পদ্ধতিতে তৈরি"
  },
  {
    icon: Star,
    title: "আয়ুর্বেদিক গুণাগুণে ভরপুর",
    description: "স্বাস্থ্যের জন্য অত্যন্ত উপকারী"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
            আমাদের ঘি কেন বিশেষ?
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-xl shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-white"
            >
              <div className="w-16 h-16 bg-golden/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-8 h-8 text-golden" />
              </div>
              
              <h3 className="font-bengali font-semibold text-lg text-dark-brown mb-3">
                {feature.title}
              </h3>
              
              <p className="font-bengali text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;