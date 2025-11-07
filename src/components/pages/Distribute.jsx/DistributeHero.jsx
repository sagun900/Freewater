import HeroImage from "../../../assets/cafe_girl.avif";

const DistributeHero = () => {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${HeroImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Text content */}
      <div className="relative z-10 px-6 sm:px-12 md:px-20 lg:px-32 xl:px-40 text-left max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
          Distribute <br />FreeWater®
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/90 leading-relaxed">
          Whether it's an event<br />
          or for your business,<br />
          we have many different<br />
          options for you!
        </p>
      </div>
    </div>
  );
};

export default DistributeHero;
