export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-primary mb-4">
        <Icon className="w-12 h-12" />
      </div>
      <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

