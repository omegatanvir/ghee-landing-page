import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "এই ঘি কি খাঁটি গরুর দুধ থেকে তৈরি?",
    answer: "হ্যাঁ, আমাদের ঘি ১০০% খাঁটি গরুর দুধ থেকে ঐতিহ্যবাহী বিলোনী পদ্ধতিতে তৈরি। কোনো ভেজাল বা মিশ্রণ নেই।"
  },
  {
    question: "কোনো প্রিজারভেটিভ আছে কি?",
    answer: "না, আমাদের ঘিতে কোনো রাসায়নিক প্রিজারভেটিভ নেই। এটি সম্পূর্ণ প্রাকৃতিক উপায়ে তৈরি এবং প্রাকৃতিকভাবেই দীর্ঘদিন সংরক্ষণ করা যায়।"
  },
  {
    question: "কতদিন সংরক্ষণ করা যাবে?",
    answer: "ঠাণ্ডা ও শুষ্ক স্থানে রাখলে ৬-১২ মাস পর্যন্ত ভালো থাকে। ফ্রিজে রাখার প্রয়োজন নেই।"
  },
  {
    question: "ডেলিভারিতে কতদিন লাগে?",
    answer: "ঢাকার ভিতরে ১-২ দিন এবং ঢাকার বাইরে ২-৩ দিনের মধ্যে পৌঁছে যাবে। জরুরি ডেলিভারির ব্যবস্থা আছে।"
  },
  {
    question: "ফেরত বা বদলের সুযোগ আছে কি?",
    answer: "আমরা ১০০% মানি-ব্যাক গ্যারান্টি দিয়ে থাকি। পণ্য নিয়ে সন্তুষ্ট না হলে ৭ দিনের মধ্যে ফেরত দিতে পারবেন।"
  },
  {
    question: "দাম কি ন্যায্য? বাজারের তুলনায় কেমন?",
    answer: "আমাদের দাম একেবারে ন্যায্য। খাঁটি গরুর ঘির জন্য এই দামে আর কোথাও পাবেন না। গুণমান বিবেচনায় খুবই সাশ্রয়ী।"
  }
];

const FAQSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-16">
          <h2 className="font-bengali font-bold text-3xl md:text-4xl text-dark-brown mb-4">
            প্রায়শই জিজ্ঞাসিত প্রশ্ন
          </h2>
          <p className="font-bengali text-lg text-gray-600 mb-4">
            আপনার মনের সব সংশয় দূর করুন
          </p>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-8">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-golden/20 rounded-lg px-6"
              >
                <AccordionTrigger className="font-bengali font-semibold text-left text-dark-brown hover:text-golden transition-colors duration-200">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-bengali text-gray-700 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <div className="bg-light-beige/50 p-6 rounded-xl">
            <p className="font-bengali text-lg text-dark-brown mb-4">
              <strong>আরও কোনো প্রশ্ন আছে?</strong>
            </p>
            <p className="font-bengali text-gray-600">
              📞 কল করুন: <span className="text-golden font-semibold">০১৭xxxxxxxx</span> (সকাল ৯টা থেকে রাত ৯টা)
            </p>
            <p className="font-bengali text-gray-600 mt-2">
              📧 ইমেইল: <span className="text-golden font-semibold">info@pureghee.com</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;