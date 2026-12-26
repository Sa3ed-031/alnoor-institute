import Container from "@/components/ui/Container";

export default function CoursesLoading() {
  return (
    <section className="py-8">
      <Container className="sm:gap-10 flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-2">
          <h1 className="sm:text-4xl text-3xl font-bold tracking-tight text-zinc-900">
            Courses
          </h1>
          <p className="sm:text-lg text-base text-zinc-600">
            Explore our range of courses and find the perfect fit for your
            learning journey.
          </p>
        </div>

        <ul className="lg:grid-cols-3 sm:grid-cols-2 sm:gap-6 grid grid-cols-1 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <li key={i}>
              <div className="h-full flex flex-col overflow-hidden animate-pulse border rounded-2xl border-zinc-200 bg-white">
                {/* image placeholder */}
                <div className="w-full aspect-video bg-zinc-200" />

                <div className="p-5 flex flex-col gap-3">
                  {/* badges */}
                  <div className="flex gap-2">
                    <div className="w-20 h-5 rounded-full bg-zinc-200" />
                    <div className="w-16 h-5 rounded-full bg-zinc-200" />
                  </div>
                  <div className="w-2/3 h-6 rounded bg-zinc-200" />
                  {/* description: two lines */}
                  <div className="w-full h-4 rounded bg-zinc-200" />
                  <div className="w-5/6 h-4 rounded bg-zinc-200" />
                  <div className="w-full h-10 rounded-xl bg-zinc-200" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
