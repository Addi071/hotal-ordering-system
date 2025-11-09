export default function CategoryTabs({ categories, activeCategory, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
            activeCategory === cat.id
              ? 'bg-primary text-white'
              : 'bg-white text-dark hover:bg-gray-100'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}

