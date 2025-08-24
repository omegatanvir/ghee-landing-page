import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import HealthBenefitsSection from "@/components/HealthBenefitsSection";
import PricingSection from "@/components/PricingSection";
import LimitedOfferSection from "@/components/LimitedOfferSection";
import ComparisonSection from "@/components/ComparisonSection";
import SocialProofSection from "@/components/SocialProofSection";
import FAQSection from "@/components/FAQSection";
import OrderFormSection from "@/components/OrderFormSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-bengali">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* Testimonials Section */}
      <TestimonialsSection />
      
      {/* Health Benefits Section */}
      <HealthBenefitsSection />
      
      {/* Pricing Section */}
      <PricingSection />
      
      {/* Limited Time Offer Section */}
      <LimitedOfferSection />
      
      {/* Comparison Section */}
      <ComparisonSection />
      
      {/* Social Proof Section */}
      <SocialProofSection />
      
      {/* FAQ Section */}
      <FAQSection />
      
      {/* Final Order Form Section */}
      <OrderFormSection />
      
      {/* Footer */}
      <footer className="bg-dark-brown text-white py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bengali font-bold text-xl text-golden mb-4">
                খাঁটি গরুর ঘি
              </h3>
              <p className="font-bengali text-gray-300 leading-relaxed">
                আপনার পরিবারের স্বাস্থ্য ও পুষ্টির জন্য ১০০% খাঁটি এবং প্রাকৃতিক ঘি। 
                ঐতিহ্যবাহী পদ্ধতিতে তৈরি, গুণমানে অতুলনীয়।
              </p>
            </div>
            
            <div>
              <h4 className="font-bengali font-semibold text-lg text-golden mb-4">
                যোগাযোগ
              </h4>
              <div className="space-y-2 font-bengali text-gray-300">
                <p>📞 ফোন: ০১৭xxxxxxxx</p>
                <p>📧 ইমেইল: info@pureghee.com</p>
                <p>🕐 সেবা সময়: সকাল ৯টা - রাত ৯টা</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-bengali font-semibold text-lg text-golden mb-4">
                গুরুত্বপূর্ণ তথ্য
              </h4>
              <div className="space-y-2 font-bengali text-gray-300">
                <p>✅ ফ্রি হোম ডেলিভারি</p>
                <p>✅ ক্যাশ অন ডেলিভারি</p>
                <p>✅ ১০০% মানি-ব্যাক গ্যারান্টি</p>
                <p>✅ ২৪/৭ কাস্টমার সাপোর্ট</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-8 text-center">
            <p className="font-bengali text-gray-400">
              © ২০২৪ খাঁটি গরুর ঘি। সকল অধিকার সংরক্ষিত।
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;