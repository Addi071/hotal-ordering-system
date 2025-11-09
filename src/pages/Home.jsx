import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import TestimonialCard from '../components/TestimonialCard';
import Footer from '../components/Footer';
import { Utensils, Shield, Clock} from 'lucide-react';
import { MENU } from '../data/menu';
import DishCard from '../components/DishCard';

export default function Home() {
  const featuredDishes = MENU.flatMap((cat) => cat.items).slice(0, 6);

  return (
    <div>
      <Hero />
      
      {/* Features */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-dark">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Utensils}
              title="Fresh & Fast Serving"
              description="We deliver fresh, hot meals right to your table in a minimal time."
            />
            <FeatureCard
              icon={Shield}
              title="Pure & Hygienic"
              description="All our ingredients are carefully selected and prepared with utmost hygiene."
            />
            <FeatureCard
              icon={Clock}
              title="Open 10am–11pm"
              description="We're open daily from morning till late night for your convenience."
            />
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-dark">Featured Dishes</h2>
            <Link
              to="/menu"
              className="text-primary hover:text-primary/80 font-semibold"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-dark">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Rajesh Kumar"
              rating={5}
              comment="Amazing food quality and fast delivery! The biryani was absolutely delicious."
              location="Mumbai"
            />
            <TestimonialCard
              name="Priya Sharma"
              rating={5}
              comment="Best restaurant in town! The paneer dishes are my favorite. Highly recommended!"
              location="Delhi"
            />
            <TestimonialCard
              name="Amit Patel"
              rating={5}
              comment="Great service and authentic taste. Will definitely order again!"
              location="Bangalore"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

