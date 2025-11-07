import Breadcrumb from "../components/BreadCrumb.jsx";

export default function Contact() {
  return (
    <>
      <Breadcrumb path={"Contact"} />
      <div className="max-w-3xl mx-auto py-20 px-6 text-center">
        <h2 className="text-4xl font-bokld mb-4">Contact Us</h2>
        <p className="text-lg mb-8">
          We’d love to hear from you! Send a message below.
        </p>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-3 rounded h-32"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}
