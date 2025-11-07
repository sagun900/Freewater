export default function Mission() {
  const features = [
    {
      title: "💸 Save Money",
      desc: "Bottled water costs 2,000× tap water.",
      img: "/freewater/mission-1.png",
    },
    {
      title: "💧 Premium Water",
      desc: "Natural spring water, BPA-free packaging.",
      img: "/freewater/mission-2.png",
    },
    {
      title: "🌍 Eco Friendly",
      desc: "Aluminum & paper cartons, no plastic.",
      img: "/freewater/mission-3.png",
    },
    {
      title: "❤ Save Lives",
      desc: "Each bottle donates $0.10 to clean water wells.",
      img: "/freewater/mission-4.png",
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-2 gap-8 text-center">
        {features.map(({ title, desc, img }) => (
          <div key={title} className="p-4">
            <img
              src={img}
              alt={""}
              className="mx-auto mb-4 w-20 h-20 object-contain"
            />
            <h3 className="text-2xl font-bold mb-2">{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
