
import BigImage from "../assets/5_bottles.avif";
import Breadcrumb from "../components/BreadCrumb.jsx";


const Book = () => {
  return (
    <>
      <Breadcrumb path={"Book"} />
      <section className="flex justify-center py-16 px-5">
        <div className="max-w-4xl w-full flex flex-col items-center gap-8">


          <img
            src={BigImage}
            alt="How to Start a Free Product Company"
            className="max-w-full h-auto"
          />


          <h1 className="text-3xl sm:text-5xl text-gray-800">
            How to Start a Free Product Company
          </h1>


          <div className="text-gray-700 text-lg leading-relaxed text-left space-y-4">
            <p>
              What if water, food, medicine, or transportation could be free? Or even negatively priced?
              What if the ads printed on your packaging were powerful enough to fund everything:
              production, distribution, donations to charity, and your salary? This book shows you how.
            </p>
            <p>
              Whether you’re an entrepreneur, activist, nonprofit leader, or just curious about how it all really works,
              this book will challenge everything you thought you knew about business and consumer behavior.
              Even if you never launch your own free product, this book will shift your perspective forever.
            </p>
            <p>
              Buy the book. Join the movement. Help change the system.
            </p>
          </div>

          <button className="bg-gray-800 text-white px-8 py-2 border hover:bg-transparent hover:text-black cursor-pointer">
            Order Now
          </button>
        </div>
      </section>
    </>
  );
};

export default Book;
