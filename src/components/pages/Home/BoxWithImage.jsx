const BoxWithImage = ({ image, rev }) => {
  return (
    <div
      className={`max-w-6xl flex flex-col ${rev ? "lg:flex-row-reverse" : "lg:flex-row"
        } items-center py-20 px-6 mx-auto gap-5`}
    >
      <div className="lg:w-1/2 flex flex-col text-left items-start">
        <h1 className="text-5xl font-bold mb-4 text-gray-800">
          Premium Spring Water. Absolutely Free.
        </h1>
        <p className="text-lg mb-6">
          FreeWater is revolutionizing consumer goods by giving away premium
          spring water, funded by ads on eco-friendly packaging.
        </p>
        <button className="px-5 py-2 border-2 border-gray-700 shadow hover:bg-gray-400 cursor-pointer">
          Learn More
        </button>
      </div>

      <div className="lg:w-1/2 flex justify-center mt-10 lg:mt-0">
        <img
          src={image}
          alt="FreeWater Bottle"
          className="shadow-lg rounded-2xl"
        />
      </div>
    </div>
  );
};

export default BoxWithImage;
