function Card({ title, description }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-bold text-gray-800">
        {title}
      </h2>

      <p className="mt-3 text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default Card;