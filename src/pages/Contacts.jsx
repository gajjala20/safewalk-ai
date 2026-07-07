import { motion } from "framer-motion";

function Contacts() {
  const contacts = [
    {
      name: "Mom",
      relation: "Primary Guardian",
      phone: "+91 9876543210",
      color: "bg-pink-500",
    },
    {
      name: "Dad",
      relation: "Guardian",
      phone: "+91 9876543211",
      color: "bg-blue-500",
    },
    {
      name: "Best Friend",
      relation: "Emergency Contact",
      phone: "+91 9876543212",
      color: "bg-green-500",
    },
  ];

  return (
    <div className="min-h-screen bg-[#090B16] text-white px-8 py-10">

      {/* Header */}

      <div className="text-center">

        <h1 className="text-5xl font-bold text-cyan-400">
          👨‍👩‍👧 Contacts
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Your trusted contacts will receive SOS alerts and live location during emergencies.
        </p>

      </div>

      {/* Contact Cards */}

      <div className="grid md:grid-cols-3 gap-8 mt-16">

        {contacts.map((contact, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-[#161B2E] rounded-3xl p-6 shadow-lg"
          >

            <div
              className={`w-20 h-20 rounded-full ${contact.color} flex items-center justify-center text-3xl mx-auto`}
            >
              👤
            </div>

            <h2 className="text-2xl font-bold text-center mt-5">
              {contact.name}
            </h2>

            <p className="text-center text-gray-400 mt-2">
              {contact.relation}
            </p>

            <p className="text-center mt-4">
              📞 {contact.phone}
            </p>

            <button className="w-full mt-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 transition">
              📞 Call
            </button>

            <button className="w-full mt-3 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition">
              💬 Message
            </button>

          </motion.div>

        ))}

      </div>

      {/* Add Contact */}

      <div className="flex justify-center mt-14">

        <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-2xl text-xl font-semibold transition">
          ➕ Add  Contact
        </button>

      </div>

      {/* Information */}

      <div className="bg-[#161B2E] rounded-3xl p-8 mt-14">

        <h2 className="text-3xl font-bold mb-6">
          Contact Features
        </h2>

        <div className="space-y-5 text-gray-300">

          <div>📍 Automatically shares live location during emergencies.</div>

          <div>🚨 Sends SOS alerts instantly.</div>

          <div>📞 Allows one-tap emergency calling.</div>

          <div>💬 Sends emergency SMS notifications.</div>

          <div>🛡 Keeps contact information secure.</div>

        </div>

      </div>

    </div>
  );
}

export default Contacts;