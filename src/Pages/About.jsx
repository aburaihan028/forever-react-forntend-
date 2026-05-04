import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";

const About = () => {
  return (
    <div className="font-sans px-6 md:px-16 lg:px-24 xl:px-32 py-10">
      {/* ABOUT US */}
      <div className="text-center text-3xl font-semibold mb-10">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="flex flex-col md:flex-row items-center gap-10">
        <img src={assets.about_img} alt="fashion" className="w-75 rounded-md" />

        <div className="text-gray-700 space-y-4">
          <p>
            Forever was born out of a passion for innovation and a desire to
            revolutionize the way people shop online. Our journey began with a
            simple idea: to provide a platform where customers can easily
            discover, explore, and purchase a wide range of products from the
            comfort of their homes.
          </p>

          <p>
            Since our inception, we've worked tirelessly to curate a diverse
            selection of high-quality products that cater to every taste and
            preference.
          </p>

          <h4 className="font-semibold text-lg">Our Mission</h4>
          <p>
            Our mission at Forever is to empower customers with choice,
            convenience, and confidence. We’re dedicated to providing a seamless
            shopping experience.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="mt-16 text-2xl font-semibold">
        {" "}
        <Title text1={"WHY"} text2={"CHOOSE US"} />{" "}
      </div>

      <div className="grid md:grid-cols-3 mt-6 border border-gray-300">
        <div className="p-6 border-b md:border-b-0 md:border-r border-gray-300">
          <h4 className="font-semibold mb-2">Quality Assurance</h4>
          <p className="text-gray-600 text-sm">
            We meticulously select and vet each product to ensure it meets our
            stringent quality standards.
          </p>
        </div>

        <div className="p-6 border-b md:border-b-0 md:border-r border-gray-300">
          <h4 className="font-semibold mb-2">Convenience</h4>
          <p className="text-gray-600 text-sm">
            With our user-friendly interface and hassle-free ordering process,
            shopping has never been easier.
          </p>
        </div>

        <div className="p-6">
          <h4 className="font-semibold mb-2">Exceptional Customer Service</h4>
          <p className="text-gray-600 text-sm">
            Our team of dedicated professionals is here to assist you every step
            of the way.
          </p>
        </div>
      </div>

      {/* SUBSCRIBE */}
      <div className="text-center mt-16">
        <h3 className="text-4xl font-semibold">Subscribe now & get 20% off</h3>
        <p className="text-gray-500 text-md mt-2">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-2 mt-6">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 w-70 md:w-[320px] border border-gray-300 outline-none"
          />
          <button className="px-6 py-2 bg-black text-white">SUBSCRIBE</button>
        </div>
      </div>
    </div>
  );
};

export default About;
