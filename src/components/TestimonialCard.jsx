export default function TestimonialCard({ name, rating, comment, location }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex items-center mb-4">
        <div className="flex text-accent">
          {[...Array(5)].map((_, i) => (
            <span key={i}>★</span>
          ))}
        </div>
        <span className="ml-2 text-gray-600">{rating}/5</span>
      </div>
      <p className="text-gray-700 mb-4 italic">"{comment}"</p>
      <div>
        <p className="font-semibold text-dark">{name}</p>
        <p className="text-sm text-gray-500">{location}</p>
      </div>
    </div>
  );
}

