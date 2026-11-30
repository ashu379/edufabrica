import React from "react";

export const metadata = {
  title: "Refund & Cancellation",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/refund_cancellation/",
  },
};

const Refund = () => {
  return (
    <>
      {/* Page Header */}
      <div className="Privacy h-[30vh] flex justify-center items-end">
        <h1 className="w-full text-center font-semibold bg-[#ffffffb3] text-4xl p-3 max-sm:text-2xl">
          Refund and Cancellation Policy
        </h1>
      </div>

      {/* Policy Content */}
      <div className="max-w-6xl mx-auto p-6 md:p-10 bg-white shadow-2xl rounded-2xl mt-10 mb-20 text-gray-800">
        <h1 className="text-3xl font-bold text-center mb-8 text-amber-600 max-sm:text-2xl">
          Cancellation and Refund Policy
        </h1>

        <p className="mb-6 leading-7">
          <strong>Edufabrica</strong> is an EdTech company that organizes
          educational workshops, training programs, and online courses for
          students and professionals.
        </p>

        {/* 1. Non-Refundable Fees */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-amber-500">
            1. Non-Refundable Fees
          </h2>

          <p className="leading-7">
            All fees paid for workshops, training programs, and online courses
            are non-refundable once the registration is confirmed. Fees will
            not be refunded if a participant is unable to attend or complete
            the program for any reason.
          </p>
        </section>

        {/* 2. Cancellation by Edufabrica */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-amber-500">
            2. Cancellation by Edufabrica
          </h2>

          <p className="leading-7">
            If Edufabrica cancels a workshop, training program, or course due
            to unforeseen circumstances, participants will be provided with an
            appropriate alternative, such as a rescheduled session, transfer
            to another batch or program, or refund, as applicable.
          </p>

          <p className="mt-3 leading-7">
            In case of a refund, a <strong>₹150 bank/payment processing
            charge</strong> may be deducted.
          </p>
        </section>

        {/* 3. Cancellation by College / IIT / Club */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-amber-500">
            3. Cancellation by College, IIT, Club, or Host Organization
          </h2>

          <p className="leading-7">
            If a workshop is cancelled, postponed, or affected due to
            circumstances involving the college, IIT, student club, university,
            or other host organization, Edufabrica will make reasonable efforts
            to support the students and provide a suitable alternative.
          </p>

          <p className="mt-3 leading-7">
            This may include rescheduling, extending, managing the workshop on
            an alternative date, or transferring the registration to another
            suitable session or program.
          </p>

          <p className="mt-3 leading-7">
            In such circumstances, the registration fee will remain{" "}
            <strong>non-refundable</strong>. Edufabrica will communicate the
            available options to the registered participants and make
            reasonable efforts to ensure that their learning opportunity is
            not affected.
          </p>
        </section>

        {/* 4. Postponement */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-amber-500">
            4. Postponement
          </h2>

          <p className="leading-7">
            If a workshop, training program, or course is postponed, registered
            participants will be informed of the revised schedule. Their
            registration will remain valid for the rescheduled session.
          </p>

          <p className="mt-3 leading-7">
            Where applicable, participants may also request a transfer to
            another eligible session or batch, subject to availability.
          </p>
        </section>

        {/* 5. Online Courses */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-amber-500">
            5. Online Courses
          </h2>

          <p className="leading-7">
            Fees paid for Edufabrica online courses are non-refundable after
            access to the course or learning material has been provided,
            unless otherwise specifically stated for that particular course.
          </p>
        </section>

        {/* 6. Contact Information */}
        <section className="mb-2">
          <h2 className="text-xl font-semibold mb-3 text-amber-500">
            6. Contact Information
          </h2>

          <p className="leading-7 mb-3">
            For any questions regarding this Cancellation and Refund Policy,
            please contact Edufabrica:
          </p>

          <div className="space-y-2 leading-7">
            <p>
              <strong>Phone:</strong>{" "}
              <a
                href="tel:+918851403432"
                className="text-blue-600 hover:underline"
              >
                +91-8851403432
              </a>
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              <a
                href="tel:+911147041565"
                className="text-blue-600 hover:underline"
              >
                +91-1147041565
              </a>
            </p>

            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:info@edufabrica.net"
                className="text-blue-600 hover:underline"
              >
                info@edufabrica.net
              </a>
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default Refund;