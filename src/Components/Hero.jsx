import { Link } from "react-router-dom";

export default function Hero({ title, subtitle, buttonText, buttonLink }) {
  return (
    <section className="bg-gradient-to-b from-purple-800 to-gray-100 py-20 px-6 text-center relative overflow-hidden">
      {/* Overlay pour un effet visuel */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-2xl mx-auto text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
          {title}
        </h1>
        <p className="text-lg md:text-xl mb-6">{subtitle}</p>
        <Link
          to={buttonLink}
          className="inline-block mt-6 bg-white text-purple-800 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-purple-700 hover:text-white transition duration-300"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
}
