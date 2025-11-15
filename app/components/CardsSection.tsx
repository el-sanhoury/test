import {
  FaTicketAlt,
  FaHourglassHalf,
  FaCheckCircle,
  FaTimesCircle,
  FaPlus,
  FaClock,
  FaUsers,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function CardsSection() {
  const cards = [
    {
      title: "Total Tickets",
      value: "1,245",
      icon: <FaTicketAlt size={28} />,
      bg: "from-purple-500 to-fuchsia-500",
    },
    {
      title: "Pending",
      value: "128",
      icon: <FaHourglassHalf size={28} />,
      bg: "from-orange-400 to-orange-600",
    },
    {
      title: "Closed",
      value: "987",
      icon: <FaCheckCircle size={28} />,
      bg: "from-green-400 to-green-600",
    },
    {
      title: "Rejected",
      value: "30",
      icon: <FaTimesCircle size={28} />,
      bg: "from-red-400 to-red-600",
    },
    {
      title: "New Today",
      value: "15",
      icon: <FaPlus size={28} />,
      bg: "from-cyan-400 to-blue-500",
    },
    {
      title: "Avg. Resolution",
      value: "4.2 Hrs",
      icon: <FaClock size={28} />,
      bg: "from-pink-400 to-fuchsia-500",
    },
    {
      title: "Active Users",
      value: "75",
      icon: <FaUsers size={28} />,
      bg: "from-violet-500 to-purple-600",
    },
    {
      title: "Critical",
      value: "7",
      icon: <FaExclamationTriangle size={28} />,
      bg: "from-red-600 to-red-700",
    },
  ];

  return (
    <section className="pb-10 bg-[#171f2e]">
      <h2
        className=" text-3xl md:text-5xl font-bold text-center  text-white  w-full  mb-8 "
      >
        Ticketing System Overview
      </h2>

      <div className="max-w-8xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 px-8">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`rounded-lg p-6 text-white shadow-lg bg-gradient-to-r ${card.bg} flex flex-col items-center text-center`}
          >
            <div className="bg-white/20 p-3 rounded-full mb-3">{card.icon}</div>
            <h3 className="text-lg font-semibold">{card.title}</h3>
            <p className="text-3xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
