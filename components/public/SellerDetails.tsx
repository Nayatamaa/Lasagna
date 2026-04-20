export default function SellerDetails() {
  return (
    <section id="about" className="py-14 px-4 bg-[#FFF9F0]">
      <div className="max-w-xl mx-auto text-center">
        <div className="w-28 h-28 rounded-full bg-[#FFD93D] mx-auto flex items-center justify-center text-5xl mb-4 shadow-md">
          👩‍🍳
        </div>
        <h2
          className="text-4xl font-bold text-[#5C3D2E] mb-2"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          Meet the Chef!
        </h2>
        <p className="text-gray-500 mb-4 leading-relaxed">
          Hi! I&apos;m Mak, and I&apos;ve been making snacks from my kitchen for over 15 years.
          Every bite is made fresh with love and the best ingredients. No preservatives,
          just pure homemade goodness! 🧡
        </p>
        <div className="flex gap-3 flex-wrap justify-center text-sm">
          <span className="bg-[#FFD93D] text-[#5C3D2E] font-semibold px-4 py-1.5 rounded-full">15+ years experience</span>
          <span className="bg-[#FF6B6B] text-white font-semibold px-4 py-1.5 rounded-full">Made fresh daily</span>
          <span className="bg-[#6BCB77] text-white font-semibold px-4 py-1.5 rounded-full">No preservatives</span>
        </div>
      </div>
    </section>
  )
}
