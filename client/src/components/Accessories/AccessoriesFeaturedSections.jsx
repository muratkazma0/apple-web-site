import { getImageUrl } from "../../lib/api";
import PropTypes from "prop-types";

function Section({ title, images, cta }) {
  return (
    <div className="flex flex-col justify-center items-center mt-8 sm:mt-12 lg:mt-16 px-4">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black text-center">
        {title}
      </h1>
      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 mt-4 sm:mt-6">
        {images.map((src, i) => (
          <img
            key={i}
            className="rounded-xl w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-none lg:w-auto"
            src={getImageUrl(src)}
            alt="accessory"
          />
        ))}
      </div>
      <p className="text-blue-600 mt-3 sm:mt-4 text-center text-sm sm:text-base">
        {cta}
      </p>
    </div>
  );
}

Section.propTypes = {
  title: PropTypes.string.isRequired,
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  cta: PropTypes.string.isRequired,
};

export default function AccessoriesFeaturedSections() {
  return (
    <div>
      <Section
        title="Holiday Gifts"
        images={["airpods5.svg", "apple_pencil5.svg", "battery5.svg"]}
        cta="Shop holiday gifts"
      />

      <div className="flex justify-center items-center mt-8 sm:mt-12 lg:mt-16 px-4">
        <img
          className="rounded-xl w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-none lg:w-auto"
          src={getImageUrl("give_wow5.svg")}
          alt="Holiday"
        />
      </div>

      <Section
        title="Featured iPhone Accessories"
        images={["iphone14_5.svg", "mgsafe_charger5.svg", "iphone14_2_5.svg"]}
        cta="Shop all iPhone accessories"
      />

      <Section
        title="Featured iPad Accessories"
        images={[
          "magic_keyboard5.svg",
          "apple_pencil5.svg",
          "magic_keyboard2.svg",
        ]}
        cta="Shop all iPad accessories"
      />

      <Section
        title="Apple Watch Bands"
        images={["bands1.svg", "bands2.svg", "bands3.svg"]}
        cta="Shop all bands"
      />

      <Section
        title="AirTag"
        images={["airtag1.svg", "airtag2.svg", "airtag3.svg"]}
        cta="Shop AirTag"
      />

      <Section
        title="Sound Essentials"
        images={["airpods_pro5.svg", "homepad_pro5.svg", "beats_.svg"]}
        cta="Shop Headphones and Speakers"
      />
    </div>
  );
}
