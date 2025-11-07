const Form = ({ Title }) => {
  return (
    <section className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-xl p-10 shadow-xl mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-10">
          {Title}
        </h1>

        <form className="flex flex-col gap-6">
          {/* First Name */}
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">
              First Name
            </label>
            <input
              type="text"
              placeholder="Enter your first name"
              className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Enter your last name"
              className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              placeholder="Enter your city"
              className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Ya nera react-google-recaptcha bata captcha halnu la tyo key haru magxa so me skipping this one login garera garnu */}
          {/* Submit Button */}
          <button
            type="submit"
            className="mt-6 bg-sky-300 text-white text-lg font-semibold py-3 px-0 w-1/5 rounded-lg hover:bg-transparent hover:text-black transition duration-500 cursor-pointer"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Form;
