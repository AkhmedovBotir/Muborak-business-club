"use client"

export default function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large purple-blue gradient orb */}
      <div
        className="orb absolute -top-1/4 -left-1/4 w-[900px] h-[900px] rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(100, 80, 180, 0.5) 0%, transparent 70%)",
          filter: "blur(120px)",
          animationDelay: "0s",
        }}
      />

      {/* Gold accent orb */}
      <div
        className="orb absolute top-1/3 -right-1/4 w-[700px] h-[700px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(180, 150, 100, 0.6) 0%, transparent 70%)",
          filter: "blur(110px)",
          animationDelay: "7s",
        }}
      />

      {/* Teal accent orb */}
      <div
        className="orb absolute bottom-1/4 left-1/3 w-[800px] h-[800px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(80, 140, 160, 0.5) 0%, transparent 70%)",
          filter: "blur(130px)",
          animationDelay: "3s",
        }}
      />

      {/* Small accent orb */}
      <div
        className="orb absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(140, 100, 180, 0.4) 0%, transparent 70%)",
          filter: "blur(100px)",
          animationDelay: "5s",
        }}
      />

      {/* Additional center orb for more depth */}
      <div
        className="orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(160, 120, 200, 0.3) 0%, transparent 70%)",
          filter: "blur(150px)",
          animationDelay: "10s",
        }}
      />
    </div>
  )
}
