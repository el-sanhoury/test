import Image from "next/image";

export default function PerformanceAndPriority() {
  const performers = [
    {
      name: "Yousra Kamal",
      tickets: 80,
      avatar: "/imgs/01.png",
    },
    {
      name: "Adam Moustafa",
      tickets: 72,
      avatar: "/imgs/02.png",
    },
    {
      name: "Karim Fahd",
      tickets: 65,
      avatar: "/imgs/03.png",
    },
  ];

  // Colors for each image border
  const borderColors = [
    "border-red-400",
    "border-green-400",
    "border-blue-400",
  ];

  //   const priorities = [
  //     { percent: "10%", label: "Critical", color: "bg-red-700" },
  //     { percent: "25%", label: "High", color: "bg-orange-600" },
  //     { percent: "40%", label: "Medium", color: "bg-yellow-600" },
  //     { percent: "25%", label: "Low", color: "bg-green-700" },
  //   ];
  const priorities = [
    {
      percent: "10%",
      label: "Critical",
      bg: "bg-red-900",
      text: "text-red-400",
    },
    {
      percent: "25%",
      label: "High",
      bg: "bg-orange-900",
      text: "text-orange-400",
    },
    {
      percent: "40%",
      label: "Medium",
      bg: "bg-yellow-800",
      text: "text-yellow-300",
    },
    {
      percent: "25%",
      label: "Low",
      bg: "bg-green-900",
      text: "text-green-400",
    },
  ];

  return (
    <section className="pb-10 max-w-8xl mx-auto px-8 rounded-lg">
      <div className="grid grid-cols-12 gap-6">
        {/* CARD 1 */}
        <div className="col-span-12 md:col-span-3 bg-[#1B2430] p-6 rounded-xl shadow-lg text-white">
          <h2 className="text-2xl font-semibold mb-5 flex items-center gap-2">
            🏅 Top Performers
          </h2>

          <div className="space-y-4">
            {performers.map((p, i) => (
              <div key={i} className="flex items-center gap-4">
                <Image
                  src={p.avatar}
                  width={48}
                  height={48}
                  alt={p.name}
                  className={`rounded-full border-2 ${borderColors[i]}`}
                />

                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-gray-400 text-sm">
                    Resolved: {p.tickets} tickets
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CARD 2 */}
        <div className="col-span-12 md:col-span-6 bg-[#1B2430] p-6 rounded-xl shadow-lg text-white">
          <h2 className="text-2xl font-semibold mb-5 flex items-center gap-2">
            📊 Ticket Priority Distribution
          </h2>

          <div className="flex flex-wrap gap-4">
            {priorities.map((p, i) => (
              <div
                key={i}
                className={`w-32 h-20 rounded-lg flex flex-col justify-center items-center ${p.bg}`}
              >
                <span className={`text-xl font-bold ${p.text}`}>
                  {p.percent}
                </span>
                <span className="text-white text-sm">{p.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:block md:col-span-3"></div>
      </div>
    </section>
  );
}
