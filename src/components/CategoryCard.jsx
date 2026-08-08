function CategoryCard({ image, title }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover"
      />

      <div className="p-5">
        <h2 className="text-2xl font-semibold text-center">
          {title}
        </h2>
      </div>
    </div>
  );
}

export default CategoryCard;