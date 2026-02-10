import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "John Smith",
    role: "CEO, TechStartup Inc.",
    content:
      "Ali delivered an exceptional AI solution for our image recognition needs. His expertise in computer vision and attention to detail exceeded our expectations. Highly recommend!",
    rating: 5,
    initials: "JS",
  },
  {
    name: "Sarah Johnson",
    role: "Data Science Manager",
    content:
      "Working with Ali was a pleasure. He built a custom ML model that improved our prediction accuracy by 40%. Very professional and communicative throughout the project.",
    rating: 5,
    initials: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Crypto Trading Firm",
    content:
      "The automated trading bot Ali developed has been running flawlessly. His understanding of both AI and trading strategies made him the perfect fit for our project.",
    rating: 5,
    initials: "MC",
  },
  {
    name: "Emily Davis",
    role: "Product Manager",
    content:
      "Ali's work on our data dashboard was outstanding. He transformed complex data into beautiful, actionable insights. Great communication and delivery on time!",
    rating: 4,
    initials: "ED",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">WHAT CLIENTS SAY</p>
          <h2 className="text-3xl md:text-4xl font-bold">Testimonials</h2>
        </div>
        <div className="max-w-4xl mx-auto relative">
          <Quote className="w-16 h-16 text-primary/20 absolute -top-8 left-0" />
          <div className="card-glass rounded-2xl p-8 md:p-12 text-center">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < testimonials[currentIndex].rating
                      ? "text-yellow-500 fill-yellow-500"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <p className="text-lg md:text-xl text-foreground/90 italic mb-8 leading-relaxed">
              "{testimonials[currentIndex].content}"
            </p>
            <div className="flex flex-col items-center">
              <Avatar className="w-16 h-16 border-2 border-primary/50 mb-4">
                <AvatarFallback className="bg-primary/20 text-primary font-bold">
                  {testimonials[currentIndex].initials}
                </AvatarFallback>
              </Avatar>
              <h4 className="font-semibold text-lg">{testimonials[currentIndex].name}</h4>
              <p className="text-muted-foreground text-sm">{testimonials[currentIndex].role}</p>
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
