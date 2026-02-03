import TestimonialsData from "../Data/Testimonials";

export default function Testimonials(props) {
  return (
    <section className="py-14 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-10">Témoignages</h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {TestimonialsData.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-lg shadow">
            <img
              src={item.image}
              alt={item.nom}
              className="w-16 h-16 rounded-full mx-auto mb-4"
            />
            <p className="text-gray-700 mb-2">"{item.avis}"</p>
            <h3 className="font-bold text-center">{item.nom}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
