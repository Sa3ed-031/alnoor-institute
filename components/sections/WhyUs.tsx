import { reasons } from "@/lib/constants";

export default function WhyUs() {
  return (
    <section className="lg:py-20 md:py-16 sm:px-6 px-4 py-12 bg-white">
      <div className="sm:gap-8 max-w-6xl flex flex-col gap-6 mx-auto">
        <div className="text-center flex flex-col gap-1">
          <p className="sm:text-base text-sm text-gray-400">Our Strengths</p>
          <h2 className="lg:text-5xl sm:text-4xl text-3xl font-extrabold text-gray-900">
            Why Choose Al-Noor
          </h2>
        </div>

        <div className="lg:gap-16 md:gap-8 md:grid-cols-2 sm:gap-6 grid grid-cols-1 gap-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="md:gap-4 sm:gap-6 flex items-start gap-4"
            >
              <div className="lg:w-20 lg:h-20 sm:w-16 sm:h-16 sm:p-4 w-12 h-12 p-3 flex shrink-0 items-center justify-center rounded-full text-white bg-blue-600">
                <div className="sm:w-8 sm:h-8 w-6 h-6">
                  <reason.icon className="w-full h-full" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="sm:text-xl text-lg font-semibold text-gray-900">
                  {reason.title}
                </h3>
                <p className="sm:text-base text-sm leading-relaxed text-gray-500">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
