"use client";

import emailjs from "@emailjs/browser";

import React from "react";
import { useForm } from "react-hook-form";
import { FiUser, FiMail } from "react-icons/fi";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { FaUserTie } from "react-icons/fa";

const Enquery_Form = () => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // ✅ FINAL FIXED SUBMIT FUNCTION
  const onSubmit = async (data) => {
    try {
      const result = await emailjs.send(
        "service_r1uv11h", // Service ID
        "template_l45aeo1", // Template ID
        {
          first_name: data.first_name,
          email: data.email,
          phone: data.phone,
          course: data.course,
          message: data.message,
        },
        "iQNwuKkypkFqOepXC", // Public Key
      );

      alert("Form submitted successfully ✅");
      reset();
    } catch (error) {
      console.log(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="form bg-white flex flex-col h-[70vh] md:h-[85vh] justify-center items-center rounded-2xl relative max-sm:w-full">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[80%] flex flex-col gap-2 p-2 rounded-lg relative py-[1em] max-sm:w-[90%] overflow-hidden"
      >
        <h2 className="text-[#343854] text-4xl font-semibold max-sm:text-2xl text-center py-[1em]">
          Enquiry Now
        </h2>

        <div className="flex flex-col justify-evenly gap-4">
          {/* Name Fields */}
          <div className="flex gap-2 max-sm:flex-col bg-white max-sm:w-[95%]">
            <div className="flex flex-col w-full max-sm:w-[98%]">
              <span className="flex gap-2 rounded-2xl items-center p-2">
                <FiUser size={30} />
                <input
                  {...register("first_name", {
                    required: "First Name is required",
                    minLength: 4,
                    maxLength: 10,
                  })}
                  placeholder="Enter Full Name"
                  type="text"
                  className="outline-none w-full max-sm:text-[0.85rem]"
                />
              </span>
              {errors.first_name && (
                <p className="text-red-500 text-sm">
                  {errors.first_name.message}
                </p>
              )}
            </div>
          </div>

          {/* Email Field */}
          <div className="flex flex-col max-sm:w-[98%] bg-white border-b-1">
            <span className="flex gap-2 rounded-2xl items-center p-2">
              <FiMail size={30} />
              <input
                {...register("email", {
                  required: "Valid email is required",
                  pattern: /^\S+@\S+$/i,
                })}
                placeholder="example@gmail.com"
                type="email"
                className="outline-none w-full max-sm:text-[0.85rem]"
              />
            </span>
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-evenly gap-4">
          {/* Course Field */}
          <div className="flex flex-col max-sm:w-[98%] bg-white border-b-1">
            <span className="flex gap-2 rounded-2xl items-center p-2">
              <FaUserTie size={30} />
              <select
                {...register("course", {
                  required: "Course selection is required",
                })}
                className="outline-none w-full bg-transparent max-sm:text-[0.85rem]"
              >
                <option value="" className="text-gray-500">
                  Select Your Course
                </option>
                <option value="Data Science">Agentic AI</option>
                <option value="Generative AI">Generative AI</option>
                 <option value="AI In Medical Imaging & Radiology">AI In Medical Imaging & Radiology</option>
                <option value="Clinical Diabetology"> Clinical Diabetology</option>
                <option value="Nanotechnology in Padeatrics">Nanotechnology in Padeatrics</option>
                <option value="Gut Microbiome & Food Microbiome"> Gut Microbiome & Food Microbiome</option>
                <option value="Clinical Dermatology Diagnosis And Treatment">Clinical Dermatology Diagnosis And Treatment </option>
                <option value="Cosmetic Dermatology Techniques and Trends">Cosmetic Dermatology Techniques and Trends</option>
                <option value="Cyber Security/Ethical hacking">Cyber Security/Ethical hacking</option>
                <option value="Regenerative Medicine & Stem Cell Technologies">Regenerative Medicine & Stem Cell Technologies</option>
                <option value="Vaccine Development & Production">Vaccine Development & Production </option>
                <option value="Medical Coding">Medical Coding</option>
                <option value="Clinical Embryology">Clinical Embryology</option>
                <option value="Techniques in DNA Protein">Techniques in DNA Protein</option>
                <option value="Medical Micro & Immunology"> Medical Micro & Immunology </option>
                 <option value="Pharmacovigilance"> Pharmacovigilance </option>
                <option value="Cancer Oncology/Biology"> Cancer Oncology/Biology</option>
                <option value="Vaccine Technology">Vaccine Technology</option>
                <option value="Drug Regulatory affairs"> Drug Regulatory affairs</option>
                <option value="Forensic Science">Forensic Science</option>
                <option value="Medical Writing">Medical Writing</option>
                <option value="Bioinformatics">Bioinformatics</option>
                <option value="Food Microbiology">Food Microbiology</option>
                <option value="Clinical Research">Clinical Research</option>
                <option value="advance infertility mangement">Advance Infertility Mangement</option>
                <option value="mbbt">MBBT</option>
                <option value="medical micro and immuno"> Medical Micro and Immuno</option>
                <option value="CRISPR & Genome Editing">CRISPR & Genome Personalized Medicine</option>
                <option value="Advanced Clinical Dermatology & Aesthetic Medicine">Advanced Clinical Dermatology & Aesthetic Medicine</option>
                <option value="AI in Healthcare">AI in Healthcare  </option>
                <option value="Forensic Science">Forensic Science</option>
                <option value="Personalized Medicine & Pharmacogenomics"> Personalized Medicine & Pharmacogenomics</option>
                <option value="Applied earth Science">Applied earth Science</option>
                <option value="Astrophysics">Astrophysics</option>
              </select>
            </span>
            {errors.course && (
              <p className="text-red-500 text-sm">{errors.course.message}</p>
            )}
          </div>

          {/* Phone Number */}
          <div className="flex flex-col max-sm:w-auto bg-white border-b-1">
            <span className="flex gap-2 rounded-2xl items-center p-2">
              <PhoneInput
                country={"in"}
                enableSearch={true}
                onChange={(value) =>
                  setValue("phone", value, { shouldValidate: true })
                }
                inputClass="!border-none !outline-none !shadow-none !ring-0"
                containerClass="w-[90%] !border-none !shadow-none !ring-0"
                className="w-auto max-sm:text-[0.85rem]"
              />
            </span>
          </div>
        </div>

        {/* Message Field */}
        <div>
          <span className="flex gap-2 rounded-2xl items-center p-2 bg-white border-b-1">
            <textarea
              {...register("message")}
              placeholder="Enter Your Message..."
              className="outline-none w-full h-14 max-sm:text-[0.85rem]"
            />
          </span>
        </div>

        {/* Submit Button */}
        <input
          disabled={isSubmitting}
          type="submit"
          value={isSubmitting ? "Submitting..." : "Submit"}
          className="bg-[#162556] text-white px-4 py-2 rounded-md cursor-pointer w-full disabled:opacity-70"
        />
      </form>

      {/* Loading Spinner */}
      {isSubmitting && (
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center bg-white bg-opacity-50 z-10">
          <div className="spinner-square">
            <div className="square-1 square"></div>
            <div className="square-2 square"></div>
            <div className="square-3 square"></div>
          </div>
          <p className="text-[#F54900] font-semibold mt-4">Submitting...</p>
        </div>
      )}
    </div>
  );
};

export default Enquery_Form;
