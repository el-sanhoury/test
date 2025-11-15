export default function RecentTicketsTable() {
  const tickets = [
    {
      id: "#00101",
      subject: "Login issue on mobile app",
      status: "Pending",
      statusColor: "bg-yellow-600",
      assigned: "Adam Mostafa",
      date: "2025-07-03 14:30",
    },
    {
      id: "#00100",
      subject: "New feature request: Dark Mode",
      status: "Closed",
      statusColor: "bg-green-600",
      assigned: "Nada Sayed",
      date: "2025-07-02 10:15",
    },
    {
      id: "#00099",
      subject: "Password reset not working",
      status: "Rejected",
      statusColor: "bg-red-600",
      assigned: "Mohamed Mahmoud",
      date: "2025-07-01 16:00",
    },
    {
      id: "#00098",
      subject: "API endpoint documentation error",
      status: "Closed",
      statusColor: "bg-green-600",
      assigned: "Yousra Kamal",
      date: "2025-06-30 09:45",
    },
  ];

  return (
    <section className="pb-10 max-w-8xl mx-auto px-8 py-3 rounded-lg">
      <div className="bg-[#1B2430] p-6 shadow-lg rounded-lg text-white">
        <h2 className="text-2xl font-semibold mb-5 flex items-center gap-2">
          <span>🧾</span> Recent Tickets
        </h2>

        {/* RESPONSIVE WRAPPER */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="text-gray-300 text-sm bg-[#2A3441]">
                <th className="py-3 px-2">TICKET ID</th>
                <th className="py-3 px-2">SUBJECT</th>
                <th className="py-3 px-2">STATUS</th>
                <th className="py-3 px-2">ASSIGNED TO</th>
                <th className="py-3 px-2">LAST UPDATE</th>
              </tr>
            </thead>

            <tbody>
              {tickets.map((t, i) => (
                <tr
                  key={i}
                  className="border-t border-gray-700/50 text-sm hover:bg-[#222B36]"
                >
                  <td className="py-4 px-2">{t.id}</td>
                  <td className="py-4 px-2">{t.subject}</td>
                  <td className="py-4 px-2">
                    <span
                      className={`px-3 py-1 text-xs rounded-full text-white ${t.statusColor}`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-4 px-2">{t.assigned}</td>
                  <td className="py-4 px-2">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
