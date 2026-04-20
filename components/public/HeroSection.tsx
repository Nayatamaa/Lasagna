export default function HeroSection() {
  return (
    <section className="bg-[#FFD93D] py-16 px-4 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="text-7xl mb-4">🧁🍢🥨🍡</div>
        <h1
          className="text-5xl font-bold text-[#5C3D2E] mb-3"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          Mum&apos;s Snack Shop!
        </h1>
        <p className="text-xl text-[#5C3D2E] mb-6 font-semibold">
          Homemade snacks made fresh, made with love 💕
        </p>
        <a
          href="#products"
          className="inline-block bg-[#FF6B6B] text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:bg-[#ff5252] transition-colors"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          See Today&apos;s Snacks ✨
        </a>
      </div>
    </section>
  )
}
