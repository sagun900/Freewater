import Breadcrumb from "../components/BreadCrumb.jsx";

export default function Advertise() {
  return (
    <>
      <Breadcrumb path={"Advertise"} />
      <div className="max-w-5xl mx-auto py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Advertise with FreeWater®</h2>
        <p className="text-lg mb-8">
          Reach millions by placing your brand message directly in consumers’
          hands — on FreeWater bottles and boxes.
        </p>
        <img
          src="https://www.interpack.com/interpackcache/pica/3/5/2/1/7/5/10066411697533824/4_FreeWater-carton_4_sides_1000x640.jpg"
          alt="Advertise FreeWater"
          className="rounded-xl shadow-lg mx-auto"
        />
      </div>
    </>
  );
}
