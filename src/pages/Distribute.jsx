import Breadcrumb from "../components/BreadCrumb.jsx";
import BigImage from "../assets/BigImage.avif"
import DistributeHero from "../components/pages/Distribute.jsx/DistributeHero.jsx";
import Form from "../components/Form.jsx";

export default function Distribute() {
  return (
    <>
      <Breadcrumb path={"Distribute"} />
      <DistributeHero />
      <div className="mb-10">
        <img
          src={BigImage}
          alt="Big Full Width"
          className="w-80vw h-auto object-cover mx-auto"
        />
      </div>
      <Form Title={'Distribute FreeWater®'} />
    </>
  );
}
