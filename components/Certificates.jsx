"use client";

export default function Certificates() {
  const certs = [
    { name: "Google DSA Certificate", issuer: "Google" },
    { name: "Meta Frontend Developer", issuer: "Meta" },
    { name: "AWS Cloud Practitioner", issuer: "AWS" },
    { name: "Coursera Full-Stack Specialization", issuer: "Coursera" },
  ];

  return (
    <section id="certificates"
      
      className="snap-start h-screen flex items-center justify-center px-10"
    >
      <div className="max-w-5xl text-center">
        <h2 className="text-4xl font-bold gradient-text mb-6">Certificates</h2>

        <div className="grid grid-cols-2 gap-6">
          {certs.map((c) => (
            <div
              key={c.name}
              className="border border-neon/40 bg-black/40 backdrop-blur-xl rounded-lg p-5 shadow-sm hover:glow transition"
            >
              <div className="text-gray-200 text-sm mb-1">{c.name}</div>
              <div className="text-[10px] text-neon">Coming Soon</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}