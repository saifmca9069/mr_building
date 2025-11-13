import React from "react";
import bgPattern from "../assets/bg-patern-2.jpg";
import healthImg from "../assets/health-kit.jpg";

export default function HealthSafety() {
  const safetyTips = [
    "All employees will wear all required safety gear, safety glasses, and safety clothing for their job/position while at their workstation.",
    "All employees working around moving machinery are prohibited from wearing loose clothing or loose jewelry.",
    "All employees working around moving machinery must have long hair tied back where it cannot fall forward or be caught in the machinery.",
    "All equipment, tools and machinery are to be kept clean and in full working condition, with any defects being immediately reported to maintenance.",
    "The instruction manuals for all machinery must be readily available for review.",
    "All equipment and machinery is to be shut down when not in use.",
    "No machinery is to be modified by any employee who is not specifically trained in the technical aspects of the machinery.",
    "All work areas are to be kept properly lit when anyone is working.",
    "All work areas are to be kept properly ventilated.",
    "All areas of the factory are to be kept clean and organized.",
    "Anyone working in the factory under the influence of drugs or alcohol will be immediately terminated."
  ];

  return (
    <section
      className="relative bg-cover bg-center pt-16 lg:pt-24 pb-12 md:pb-20"
      style={{ backgroundImage: `url(${bgPattern})` }}
    >
      <div className="container mx-auto px-6">
        {/* Row */}
        <div className="flex flex-col lg:flex-row items-start gap-10 mb-16">
          {/* Left Column */}
          <div className="lg:w-7/12 space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Health & <span className="text-blue-600">Safety</span>
            </h2>
            <p className="text-gray-700">
              Workplace safety is our top priority at <b>MR Building System</b>. We ensure that every worker is equipped with the necessary training, equipment, and awareness to prevent accidents. Our policies are designed to maintain a safe and productive environment across all manufacturing units and offices.
            </p>
            <p className="text-gray-700">
              Our Health & Safety program covers all aspects of factory operations including handling machinery, working at heights, chemical handling, electrical safety, and emergency preparedness. Every process is continuously monitored to comply with the latest safety standards and ISO certifications.
            </p>
            <p className="text-gray-700">
              In addition to regular inspections and safety audits, MR Building System provides periodic safety training sessions for all employees. We believe that a well-informed workforce is a safer workforce, and continuous learning and awareness are key to achieving zero accidents.
            </p>
            <p className="text-gray-700">
              Employees are encouraged to report unsafe conditions immediately, and proactive steps are taken to correct any potential hazards. From personal protective equipment (PPE) to machine safety guards, every precaution is enforced with utmost diligence.
            </p>
            <p className="text-gray-700">
              Below are some key safety guidelines that every worker at MR Building System must follow to ensure a secure working environment.
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:w-5/12">
            <div className="relative">
              <img
                src={healthImg}
                alt="Health & Safety"
                className="rounded-lg shadow-lg w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Safety Tips */}
        <div className="lg:w-full">
          <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
            Health & Safety Tips
          </h3>
          <div className="space-y-2 text-gray-700">
            {safetyTips.map((tip, idx) => (
              <p key={idx}>
                <b>{idx + 1}.</b> {tip}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
