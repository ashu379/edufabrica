"use client";

import { useState } from "react";

const Verification = () => {
  const [certificate, setCertificate] = useState(null);
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getData = async (id) => {
    const url = "https://edufabrica.net/Certificate.php?id=";
    setLoading(true);
    setError(null);
    setCertificate(null);

    try {
      const response = await fetch(url + id);

      if (!response.ok) {
        throw new Error("Certificate not found");
      }

      const res = await response.json();

      if (!res?.data) {
        throw new Error("Certificate not found");
      }

      setCertificate(res.data);
    } catch (err) {
      console.error("❌ Fetch error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (id.trim()) {
      getData(id.trim());
    }
  };

  return (
    <>
      <div className="Events_top h-[30vh] flex justify-center items-end">
        <h1 className="w-full text-center font-semibold bg-[#ffffffb3] text-4xl p-2">
          Verification Certificate
        </h1>
      </div>

      <div className="w-[60%] m-auto p-4 border my-4 max-sm:w-[90%]">
        <form
          onSubmit={handleSearch}
          className="w-full flex items-center max-sm:flex-col"
        >
          <label className="w-full relative block p-2">
            <span className="sr-only">Certificate ID</span>
            <input
              className="placeholder:italic text-[1.2rem] block bg-white w-full border rounded-md py-2 pl-4 pr-3 shadow-sm focus:ring-1"
              placeholder="Enter your Certificate ID"
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />
          </label>

          <button
            type="submit"
            disabled={!id.trim() || loading}
            className={`py-2 px-4 rounded font-bold ml-2 ${
              !id.trim() || loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-700 text-white"
            }`}
          >
            {loading ? "Loading..." : "Submit"}
          </button>
        </form>

        {loading && (
          <p className="text-center mt-2">Loading certificate...</p>
        )}

        {error && (
          <p className="text-red-500 text-center mt-2">{error}</p>
        )}

        {certificate && (
          <div className="w-full max-w-4xl mx-auto bg-white border-[6px] border-yellow-500 p-6 sm:p-10 rounded-2xl shadow-xl text-center font-serif">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 uppercase">
              Certificate of Completion
            </h1>

            <div className="border-t-2 border-dashed my-6"></div>

            <div className="text-left sm:text-lg space-y-4">
              <p>
                <strong>Certificate Number:</strong>{" "}
                <span className="text-blue-800">{certificate.cnum}</span>
              </p>
              <p>
                <strong>Student Name:</strong>{" "}
                <span className="text-blue-800">{certificate.name}</span>
              </p>
              <p>
                <strong>Course Topic:</strong>{" "}
                <span className="text-blue-800">{certificate.project}</span>
              </p>
              <p>
                <strong>Venue:</strong>{" "}
                <span className="text-blue-800">{certificate.assoc}</span>
              </p>
            </div>

            <div className="border-t-2 border-dashed my-6"></div>

            <p className="text-sm text-gray-500 italic">
              This certificate is awarded for the successful completion of the
              course/workshop.
            </p>
          </div>
        )}

        {!loading && !error && !certificate && id && (
          <p className="text-gray-500 text-center mt-2">
            No certificate found with this ID  
          </p>
        )}
      </div>

      <div className="h-[40vh]"></div>
    </>
  );
};

export default Verification;
