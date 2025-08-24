import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Truck, Shield } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import gheeJarImage from "@/assets/ghee-jar-product.jpg";

const OrderFormSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    package: '500gm'
  });

  const packages = [
    { id: '250gm', name: '২৫০গ্রাম জার', price: '৪৯৫' },
    { id: '500gm', name: '৫০০গ্রাম জার', price: '৯৫০' },
    { id: '1kg', name: '১ কেজি প্যাক', price: '১৭৫০' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.address) {
      toast({
        title: "তথ্য অসম্পূর্ণ",
        description: "দয়া করে সব তথ্য পূরণ করুন",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "অর্ডার সফল!",
      description: "আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব",
    });

    // Reset form
    setFormData({
      name: '',
      phone: '',
      address: '',
      package: '500gm'
    });
  };

  const selectedPackage = packages.find(pkg => pkg.id === formData.package);

  return (
    <section className="py-20 bg-light-beige/30">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-16">
          <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
            খাঁটি ঘি দিয়ে স্বাস্থ্য ও স্বাদের যত্ন নিন – আজই অর্ডার করুন
          </h2>
          <p className="font-bengali text-lg text-gray-600 mb-4">
            মাত্র কয়েক ক্লিকেই আপনার ঘর পর্যন্ত পৌঁছে যাবে খাঁটি ঘি
          </p>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Summary */}
          <div className="space-y-6">
            <Card className="shadow-card border-none">
              <CardHeader className="text-center bg-light-beige/50">
                <h3 className="font-bengali font-bold text-xl text-dark-brown">
                  আপনার অর্ডার
                </h3>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <img 
                    src={gheeJarImage}
                    alt="খাঁটি ঘি"
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h4 className="font-bengali font-semibold text-dark-brown">
                      খাঁটি গরুর ঘি
                    </h4>
                    <p className="font-bengali text-golden">
                      {selectedPackage?.name} - ৳{selectedPackage?.price}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t pt-4">
                  <div className="flex items-center space-x-3">
                    <Truck className="w-5 h-5 text-green-500" />
                    <span className="font-bengali text-sm">ফ্রি ডেলিভারি</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-blue-500" />
                    <span className="font-bengali text-sm">১০০% মানি-ব্যাক গ্যারান্টি</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <ShoppingCart className="w-5 h-5 text-golden" />
                    <span className="font-bengali text-sm">ক্যাশ অন ডেলিভারি</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4">
              <Badge variant="outline" className="justify-center py-3 bg-white border-golden">
                <span className="font-bengali">১০০% খাঁটি</span>
              </Badge>
              <Badge variant="outline" className="justify-center py-3 bg-white border-golden">
                <span className="font-bengali">নিরাপদ ডেলিভারি</span>
              </Badge>
              <Badge variant="outline" className="justify-center py-3 bg-white border-golden">
                <span className="font-bengali">গুণমান নিশ্চিত</span>
              </Badge>
              <Badge variant="outline" className="justify-center py-3 bg-white border-golden">
                <span className="font-bengali">সাশ্রয়ী দাম</span>
              </Badge>
            </div>
          </div>

          {/* Order Form */}
          <Card className="shadow-card border-none">
            <CardHeader className="bg-golden/10">
              <h3 className="font-bengali font-bold text-xl text-dark-brown text-center">
                অর্ডার ফর্ম
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Package Selection */}
                <div>
                  <Label className="font-bengali font-semibold text-dark-brown mb-3 block">
                    প্যাকেজ নির্বাচন করুন *
                  </Label>
                  <RadioGroup 
                    value={formData.package} 
                    onValueChange={(value) => setFormData({...formData, package: value})}
                  >
                    {packages.map((pkg) => (
                      <div key={pkg.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-light-beige/20">
                        <RadioGroupItem value={pkg.id} id={pkg.id} />
                        <label htmlFor={pkg.id} className="flex-1 cursor-pointer">
                          <div className="flex justify-between items-center">
                            <span className="font-bengali font-medium">{pkg.name}</span>
                            <span className="font-bengali font-bold text-golden">৳{pkg.price}</span>
                          </div>
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Personal Information */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="font-bengali font-semibold text-dark-brown">
                      নাম *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                      className="font-bengali"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="font-bengali font-semibold text-dark-brown">
                      মোবাইল নাম্বার *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="০১xxxxxxxxx"
                      className="font-bengali"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="address" className="font-bengali font-semibold text-dark-brown">
                      সম্পূর্ণ ঠিকানা *
                    </Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      placeholder="বাড়ি/রোড নং, এলাকা, থানা, জেলা"
                      className="font-bengali"
                      rows={3}
                      required
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-light-beige/50 p-4 rounded-lg">
                  <p className="font-bengali font-semibold text-dark-brown mb-2">
                    💳 পেমেন্ট পদ্ধতি:
                  </p>
                  <p className="font-bengali text-gray-700">
                    ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে টাকা দিন)
                  </p>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit"
                  className="w-full bg-golden hover:bg-golden/90 text-dark-brown font-bengali font-bold text-lg py-6 rounded-xl shadow-button transition-all duration-300 hover:scale-105"
                >
                  👉 অর্ডার সম্পন্ন করুন
                </Button>

                <div className="text-center text-sm text-gray-500 font-bengali">
                  অর্ডার করার মানে আপনি আমাদের <span className="text-golden">শর্তাবলী</span> মেনে নিচ্ছেন
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default OrderFormSection;