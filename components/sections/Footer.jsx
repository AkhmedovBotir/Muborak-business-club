export default function Footer() {
  return (
    <footer className="bg-[rgb(15,15,20)] border-t border-[rgb(40,40,50)] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-[rgb(180,160,120)] mb-4">Business Club</h3>
            <p className="text-gray-400 leading-relaxed">
              Muvaffaqiyatli tadbirkorlar va biznes rahbarlari uchun eksklyuziv hamjamiyat. Professional o'sish va
              strategik hamkorliklar platformasi.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-200">Tezkor havolalar</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-[rgb(180,160,120)] transition-colors">
                  Klub haqida
                </a>
              </li>
              <li>
                <a href="#events" className="text-gray-400 hover:text-[rgb(180,160,120)] transition-colors">
                  Tadbirlar
                </a>
              </li>
              <li>
                <a href="#members" className="text-gray-400 hover:text-[rgb(180,160,120)] transition-colors">
                  A'zolar
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[rgb(180,160,120)] transition-colors">
                  Aloqa
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-200">Ijtimoiy tarmoqlar</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-[rgb(20,20,30)] border border-[rgb(40,40,50)] rounded-lg flex items-center justify-center hover:border-[rgb(180,160,120)] transition-colors"
              >
                <span className="text-gray-400">T</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[rgb(20,20,30)] border border-[rgb(40,40,50)] rounded-lg flex items-center justify-center hover:border-[rgb(180,160,120)] transition-colors"
              >
                <span className="text-gray-400">I</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[rgb(20,20,30)] border border-[rgb(40,40,50)] rounded-lg flex items-center justify-center hover:border-[rgb(180,160,120)] transition-colors"
              >
                <span className="text-gray-400">L</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[rgb(20,20,30)] border border-[rgb(40,40,50)] rounded-lg flex items-center justify-center hover:border-[rgb(180,160,120)] transition-colors"
              >
                <span className="text-gray-400">F</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[rgb(40,40,50)] pt-8 text-center">
          <p className="text-gray-400">© 2026 Business Club. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}
