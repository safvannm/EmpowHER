import React from "react";

const GeneralGuidelines: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="font-serif text-4xl text-pink-600 font-bold leading-tight mb-8 text-center">
        <span className="text-zinc-800">General</span> Guidelines
      </h2>

    <div className="grid md:grid-cols-2 gap-6 mt-8">
      {[
        "Registration should be made only through the website. On-the-spot registration is not encouraged.",
        "All competitions are open to students, research scholars, faculty and staff.",
        "Achievers Award is faculty-only.",
        "Certificates will be provided to all participants and winners.",
        "Participants must report 15 minutes before the competition time.",
        "All materials/tools must be brought by participants unless specified.",
        "The decision of the Jury/Panel is final and binding.",
        "ICC reserves the right to cancel or reschedule events if necessary.",
      ].map((item, index) => (
        <div
          key={index}
          className="flex items-start gap-4 bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-pink-100 rounded-xl p-5"
        >
          <div className="w-8 h-8 flex-shrink-0 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center font-semibold">
            {index + 1}
          </div>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            {item}
          </p>
        </div>
      ))}
    </div>
    </div>
  );
};

export default GeneralGuidelines;