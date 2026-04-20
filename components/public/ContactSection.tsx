export default function ContactSection() {
  return (
    <section id="contact" className="py-14 px-4 bg-[#6BCB77]">
      <div className="max-w-xl mx-auto text-center">
        <h2
          className="text-4xl font-bold text-white mb-2"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          Get In Touch 📱
        </h2>
        <p className="text-green-100 mb-8">Have questions? Reach out anytime!</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/60123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-[#5C3D2E] font-bold px-6 py-3 rounded-full shadow hover:bg-[#FFD93D] transition-colors"
          >
            💬 WhatsApp Us
          </a>
          <a
            href="tel:+60123456789"
            className="flex items-center gap-2 bg-white text-[#5C3D2E] font-bold px-6 py-3 rounded-full shadow hover:bg-[#FFD93D] transition-colors"
          >
            📞 Call Us
          </a>
        </div>
        <p className="mt-6 text-green-100 text-sm">
          Operating hours: Mon – Sat, 8am – 6pm
        </p>
      </div>
    </section>
  )
}
