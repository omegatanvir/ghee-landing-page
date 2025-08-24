import { Button } from "@/components/ui/button";
import { CheckCircle, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import heroGheeJar from "@/assets/hero-ghee-jar-transparent.png";
import bengaliMotifs from "@/assets/bengali-motifs-bg.png";

const HeroSection = () => {
  return (
    <section className="relative gradient-hero min-h-screen flex flex-col">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10 bg-repeat bg-center"
        style={{
          backgroundImage: `url(${bengaliMotifs})`,
          backgroundSize: '300px 300px'
        }}
      ></div>
      
      {/* Main Hero Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="font-bengali font-bold text-4xl md:text-5xl xl:text-6xl text-dark-brown leading-tight">
                  খাঁটি গরুর ঘি – স্বাদ, স্বাস্থ্য ও ঐতিহ্যের আসল প্রতিচ্ছবি
                </h1>
                
                <div className="space-y-3">
                  <p className="font-bengali text-xl md:text-2xl text-golden font-medium leading-relaxed">
                    গ্রামবাংলার খামারের দুধ থেকে তৈরি, কোনো রাসায়নিক ছাড়াই
                  </p>
                  <p className="font-bengali text-lg md:text-xl text-dark-brown/80">
                    আপনার পরিবারকে দিন আসল ঘির গুণাগুণ।
                  </p>
                </div>
              </div>

              {/* Trust Points */}
              <div className="space-y-4">
                {[
                  "১০০% প্রাকৃতিক ও স্বাস্থ্যকর",
                  "শুদ্ধ গরুর দুধ থেকে তৈরি", 
                  "স্বাদে খাঁটি, ঘ্রাণে অনন্য"
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-golden rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bengali text-lg text-dark-brown font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-golden hover:bg-golden/90 text-dark-brown font-bengali font-bold text-lg px-8 py-6 rounded-xl shadow-button transition-all duration-300 hover:scale-105"
                >
                  👉 এখনই অর্ডার করুন
                </Button>
                
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-2 border-dark-brown text-dark-brown hover:bg-dark-brown hover:text-white font-bengali font-semibold text-lg px-8 py-6 rounded-xl transition-all duration-300"
                >
                  📦 প্যাকেজ দেখুন
                </Button>
              </div>
            </div>

            {/* Right Side - Product Visual */}
            <div className="relative flex justify-center">
              {/* Main Ghee Jar */}
              <div className="relative z-10">
                <img 
                  src={heroGheeJar}
                  alt="খাঁটি গরুর ঘি"
                  className="w-full max-w-md h-auto drop-shadow-2xl"
                />
                
                {/* Trust Badge */}
                <Badge className="absolute top-4 right-4 bg-white/90 text-dark-brown border border-golden px-4 py-2 shadow-lg">
                  <span className="font-bengali font-semibold">100% Pure • Lab Tested</span>
                </Badge>
              </div>

              {/* Floating Icons */}
              <div className="absolute inset-0">
                {/* Desi Cow Icon */}
                <div className="absolute top-20 left-8 bg-white/90 backdrop-blur rounded-full p-4 shadow-lg animate-float">
                  <div className="text-center">
                    <span className="text-2xl">🐄</span>
                    <p className="font-bengali text-xs text-dark-brown font-medium mt-1">দেশি গরুর দুধ</p>
                  </div>
                </div>

                {/* Natural Ingredients Icon */}
                <div className="absolute top-32 right-12 bg-white/90 backdrop-blur rounded-full p-4 shadow-lg animate-float-delayed">
                  <div className="text-center">
                    <span className="text-2xl">🌿</span>
                    <p className="font-bengali text-xs text-dark-brown font-medium mt-1">প্রাকৃতিক উপাদান</p>
                  </div>
                </div>

                {/* Chemical Free Icon */}
                <div className="absolute bottom-20 left-12 bg-white/90 backdrop-blur rounded-full p-4 shadow-lg animate-float">
                  <div className="text-center">
                    <span className="text-2xl">🛡️</span>
                    <p className="font-bengali text-xs text-dark-brown font-medium mt-1">রাসায়নিক মুক্ত</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Marquee Bar */}
      <div className="bg-golden py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          <span className="font-bengali font-semibold text-dark-brown text-lg mx-8">
            🔥 জানুয়ারি মাসে সব অর্ডারে ফ্রি ডেলিভারি • সীমিত সময়ের অফার • আজই অর্ডার করুন!
          </span>
          <span className="font-bengali font-semibold text-dark-brown text-lg mx-8">
            🔥 জানুয়ারি মাসে সব অর্ডারে ফ্রি ডেলিভারি • সীমিত সময়ের অফার • আজই অর্ডার করুন!
          </span>
          <span className="font-bengali font-semibold text-dark-brown text-lg mx-8">
            🔥 জানুয়ারি মাসে সব অর্ডারে ফ্রি ডেলিভারি • সীমিত সময়ের অফার • আজই অর্ডার করুন!
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;