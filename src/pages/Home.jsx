import Mission from "../components/pages/Home/Mission";
import drinkWater from "../assets/drink_water.avif";
import boy from "../assets/blak.avif";
import BoxWithImage from "../components/pages/Home/BoxWithImage.jsx";
import Bottles from "../assets/Bottles.avif"
import Form from "../components/Form.jsx";
import { useNavigate } from "react-router-dom";


export default function Home() {
  const nav = useNavigate();
  return (
    <section>

      {/* Home page starting */}
      <div className="flex justify-center">
        <img src="/freewater/websiteBottles.png" alt="webbottle" />
      </div>

      <div className=" flex flex-col items-center gap-4">
        <p className="text-gray-700 text-3xl text-center">Put Your Brand In Everyone's Hand!</p>
        <button
          onClick={() => nav('/advertise')}
          className="bg-white text-black border border-black px-5 py-2 hover:bg-black hover:text-white transition duration-500 mb-10 cursor-pointer">
          Advertise with us
        </button>
      </div>

      {/* Missions - I dont got the photos :( */}
      <Mission />
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between bg-white p-4 sm:p-6 gap-6">
        <video
          id="comp-lmgh4qz0_video"
          crossOrigin="anonymous"
          playsInline
          preload="auto"
          muted
          loop
          autoPlay
          src="https://video.wixstatic.com/video/bfcb9b_7acc406637ce4727ad0391a8ef6b86fb/720p/mp4/file.mp4"
          className="w-full sm:w-1/2"
        ></video>

        <p className="w-full sm:w-1/2 text-center sm:text-left text-base sm:text-lg leading-relaxed text-gray-700">
          FreeWater® is a revolutionary advertising platform that gives away
          premium spring water for free — paid for by the ads on the packaging.
          Each bottle donates ten cents to fight the global water crisis. If
          just 10% of Americans choose FreeWater™, we will donate a billion
          dollars to charity annually.
        </p>
      </div>
      {/* 2ta boxes with images idk sumthing like that*/}
      <BoxWithImage image={boy} className="mb-5" />
      <BoxWithImage image={Bottles} rev={true} />

      {/* Launch free products section */}
      <div>
        <h1 className="text-5xl font-bold text-center mb-4 text-gray-800">
          "HOW TO LAUNCH A FREE PRODUCT COMPANY-AND MAKE IT WORK"
        </h1>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] items-center gap-8 py-16 px-6">
          {/* Left Section */}
          <div className="flex flex-col items-start text-gray-700 space-y-6">
            <p className="text-2xl leading-relaxed">
              Please support us by ordering this book. It's a step-by-step guide to
              turning any product into something you can give away for free or
              negatively priced—and even at a profit. Whether you’re an
              entrepreneur, marketer, activist, or just someone who loves bold
              ideas, you’ll walk away with the tools to launch your own
              impact-driven organization.
            </p>

            <button className="bg-gray-700 border border-black px-6 py-2 font-medium hover:bg-gray-800 transition self-center text-white">
              Order Book
            </button>
          </div>

          {/* Right Section (Image) */}
          <div className="flex justify-center">
            <img
              src={drinkWater}
              alt="Book cover"
              className="rounded-lg shadow-md max-w-full h-auto"
            />
          </div>


        </div>
        {/* Login Form */}

        <Form Title={'Subscribe To Get Your FreeWater®'} />
      </div>

    </section>
  )
}
