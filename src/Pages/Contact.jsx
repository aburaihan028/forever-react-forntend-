import React from "react";
import { assets } from "../assets/frontend_assets/assets";
import Title from "../components/Title";

const Contact = () => {
  return (
    <div className="px-6 md:px-16 py-10 font-sans">
      {/* TITLE */}
      <div className="text-center text-2xl font-semibold mb-10 relative inline-block w-full">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      {/* MAIN SECTION */}
      <div className="flex flex-col md:flex-row items-center gap-12 justify-center">
        {/* IMAGE */}
        <img
          src={assets.contact_img}
          alt="contact"
          className="w-[320px] md:w-100 rounded-md"
        />

        {/* INFO */}
        <div className="text-gray-700 max-w-md space-y-4">
          <h3 className="text-lg font-semibold">Our Store</h3>

          <p>
            54709 Willms Station <br />
            Suite 350, Washington, USA
          </p>

          <p>
            Tel: (415) 555-0132 <br />
            Email: admin@forever.com
          </p>

          <h3 className="text-lg font-semibold mt-4">Careers at Forever</h3>

          <p>Learn more about our teams and job openings.</p>

          <button className="mt-3 px-6 py-2 border border-black hover:bg-black hover:text-white transition">
            Explore Jobs
          </button>
        </div>
      </div>

      {/* SUBSCRIBE */}
      <div className="text-center mt-20">
        <h3 className="text-xl font-semibold">Subscribe now & get 20% off</h3>

        <p className="text-gray-500 text-sm mt-2">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-2 mt-6">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 w-70 md:w-87.5 border border-gray-300 outline-none"
          />
          <button className="px-6 py-2 bg-black text-white">SUBSCRIBE</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
