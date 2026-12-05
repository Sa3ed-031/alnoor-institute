import { reasons } from "@/lib/constants";
import Container from "@/components/ui/Container";

export default function WhyUs() {
  return (
    <section className="lg:py-20 md:py-16 py-12 bg-white">
      <Container className="sm:gap-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1 text-center">
          <p className="sm:text-base text-sm text-gray-500">Our Strengths</p>
          <h2 className="lg:text-5xl sm:text-4xl text-3xl font-extrabold text-gray-900">
            Why Choose Al-Noor
          </h2>
        </div>

        <ul className="lg:gap-16 md:grid-cols-2 md:gap-8 sm:gap-6 grid grid-cols-1 gap-4">
          {reasons.map((reason) => (
            <li key={reason.title} className="sm:gap-6 flex items-start gap-4">
              {/* fixed-size circle, icon centered by flex */}
              <div className="lg:w-20 lg:h-20 sm:w-16 sm:h-16 w-12 h-12 flex shrink-0 items-center justify-center rounded-full text-white bg-blue-600">
                <reason.icon className="sm:w-8 sm:h-8 w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="sm:text-xl text-lg font-semibold text-gray-900">
                  {reason.title}
                </h3>
                <p className="sm:text-base text-sm leading-relaxed text-gray-500">
                  {reason.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
