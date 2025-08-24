import { Button } from "@/components/ui/button";
import { Clock, Gift } from "lucide-react";
import { useState, useEffect } from "react";

const LimitedOfferSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="gradient-offer py-20 text-white">
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <div className="mb-8">
          <Gift className="w-16 h-16 text-golden mx-auto mb-4" />
          <h2 className="font-bengali font-bold text-3xl md:text-4xl mb-4">
            বিশেষ অফার: জানুয়ারির মধ্যে অর্ডার করলে পাচ্ছেন ফ্রি ডেলিভারি!
          </h2>
          <p className="font-bengali text-xl text-golden">
            সীমিত সময়ের জন্য - এই সুযোগ হাতছাড়া করবেন না!
          </p>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <Clock className="w-8 h-8 text-golden mr-3" />
            <span className="font-bengali text-lg">অফার শেষ হতে বাকি:</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-lg mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-golden">{timeLeft.days}</div>
              <div className="font-bengali text-sm">দিন</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-golden">{timeLeft.hours}</div>
              <div className="font-bengali text-sm">ঘন্টা</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-golden">{timeLeft.minutes}</div>
              <div className="font-bengali text-sm">মিনিট</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-golden">{timeLeft.seconds}</div>
              <div className="font-bengali text-sm">সেকেন্ড</div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 max-w-2xl mx-auto">
            <h3 className="font-bengali font-semibold text-xl mb-3 text-golden">
              🎁 বিশেষ সুবিধা সমূহ:
            </h3>
            <ul className="font-bengali text-left space-y-2">
              <li>✅ সম্পূর্ণ ফ্রি ডেলিভারি</li>
              <li>✅ ১০০% মানি-ব্যাক গ্যারান্টি</li>
              <li>✅ প্রিমিয়াম প্যাকেজিং</li>
              <li>✅ ২৪ ঘন্টা কাস্টমার সাপোর্ট</li>
            </ul>
          </div>

          <Button 
            size="lg"
            className="bg-golden hover:bg-golden/90 text-dark-brown font-bengali font-bold text-xl px-12 py-6 rounded-xl shadow-button transition-all duration-300 hover:scale-110 animate-pulse"
          >
            👉 আজই কিনুন - ফ্রি ডেলিভারি পান!
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LimitedOfferSection;