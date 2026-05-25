export default function BSBDreamTripLanding() {
  return (
    <div className="bg-[#020B2D] text-white font-sans overflow-x-hidden">
      {/* HERO */}
      <section
        className="relative min-h-screen bg-cover bg-center flex flex-col justify-center items-center text-center px-6"
        style={{ backgroundImage: "url('/Viajes.png')" }}
      >
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 max-w-6xl">
          <h1 className="text-5xl md:text-8xl font-extrabold leading-tight uppercase">
            Vive <span className="text-[#F6C443] normal-case">Las Vegas</span>
            <br /> con los
          </h1>

          <h2 className="text-4xl md:text-7xl font-black text-white drop-shadow-lg mt-4">
            BACKSTREET BOYS
          </h2>

          <p className="text-[#F6C443] text-2xl md:text-5xl mt-6 font-light italic">
            El viaje que todo fan soñó desde los 90’s
          </p>

          <div className="mt-16">
            <h3 className="text-3xl md:text-6xl font-bold">
              Todo lo que necesitas para tu viaje
            </h3>

            <div className="grid grid-cols-3 gap-10 mt-10 max-w-3xl mx-auto">
              <div className="flex flex-col items-center">
                <div className="text-6xl">🏨</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="text-6xl">🎟️</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="text-6xl">👥</div>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp */}
        <a
          href="https://wa.me/"
          className="fixed bottom-6 right-6 z-50 bg-green-500 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl text-4xl"
        >
          💬
        </a>
      </section>

      {/* EXPERIENCIAS */}
      <section className="py-24 px-6 bg-[#010726]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-5xl md:text-7xl font-black text-[#D4BE58] mb-20 uppercase">
            Elige tu experiencia
          </h2>

          <div className="space-y-12">
            {[
              {
                title: 'Sold Out',
                date: '11 de julio',
                price: '$1600',
                sold: true,
              },
              {
                title: 'FAN',
                date: '25 de julio',
                price: '$1198',
              },
              {
                title: 'FAN',
                date: '31 de julio',
                price: '$1198',
              },
              {
                title: 'FAN',
                date: '20 de agosto',
                price: '$1198',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="grid md:grid-cols-3 gap-10 items-center bg-[#020B2D] rounded-3xl p-8 border border-[#1C2C5A]"
              >
                {/* Left */}
                <div className="relative bg-[url('/BSB DreamTrip.png')] bg-cover bg-center rounded-2xl h-[220px] flex flex-col justify-center items-center">
                  <div className="absolute inset-0 bg-black/55 rounded-2xl"></div>

                  {item.sold && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white font-black px-6 py-2 rotate-[-12deg] text-2xl shadow-xl z-20">
                      SOLD OUT
                    </div>
                  )}

                  <div className="relative z-10 text-center">
                    <h3 className="text-6xl font-black text-[#D4BE58]">
                      {item.title}
                    </h3>
                    <p className="text-3xl text-[#D4BE58] font-semibold mt-2">
                      {item.date}
                    </p>
                  </div>
                </div>

                {/* Middle */}
                <div className="text-center md:text-left">
                  <p className="text-3xl font-bold leading-relaxed">
                    4 días / 3 noches
                  </p>

                  <p className="mt-4 text-2xl leading-relaxed text-gray-200">
                    Hotel 4 estrellas · Strip de Las Vegas · Dos personas
                    <br />
                    2 Boletas General Admission The Sphere
                  </p>
                </div>

                {/* Right */}
                <div className="flex flex-col items-center justify-center">
                  <div className="text-6xl font-black text-[#D4BE58]">
                    {item.price}
                  </div>

                  <button className="mt-6 bg-[#F6C443] hover:bg-[#FFD86A] text-black font-bold px-12 py-4 rounded-full text-2xl transition-all">
                    Reservar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KIT FAN */}
      <section className="bg-[#F4F4F6] text-[#103B66] py-28 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <img
              src="/BSB DreamTrip.png"
              alt="Kit Fan"
              className="rounded-3xl shadow-2xl max-w-full"
            />
          </div>

          <div>
            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              ¡Adquiere la camiseta oficial del BSB Fans Club Latino!
            </h2>

            <div className="flex items-center gap-6 mt-10">
              <span className="text-5xl italic">Por tan solo</span>
              <div className="bg-[#103B66] text-white px-8 py-5 rounded-full text-5xl font-black">
                $45
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-12 text-xl">
              <div className="bg-white rounded-2xl p-5 shadow-lg">
                ✨ Colores brillantes
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-lg">
                👕 Tela suave y fresca
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-lg">
                💙 Ligera y cómoda
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-lg">
                🎵 Hecha por fans para fans
              </div>
            </div>

            <div className="flex flex-wrap gap-5 mt-12">
              <button className="bg-[#F6C443] hover:bg-[#FFD86A] text-black font-bold px-8 py-4 rounded-full text-xl">
                Quiero mi camiseta en Las Vegas
              </button>

              <button className="bg-[#F6C443] hover:bg-[#FFD86A] text-black font-bold px-8 py-4 rounded-full text-xl">
                Quiero envío dentro de USA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="relative py-32 px-6 bg-cover bg-center"
        style={{ backgroundImage: "url('/Viajes.png')" }}>

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-8xl font-black uppercase leading-tight">
            Vive la experiencia
            <br />
            <span className="text-[#F6C443] italic normal-case">
              Completa en Las Vegas
            </span>
          </h2>

          <p className="mt-8 text-2xl md:text-4xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
            No vayas solo al concierto... conviértelo en el viaje de tu vida.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/20">
              <div className="text-6xl">🏨</div>
              <h3 className="text-3xl font-bold mt-6">4 días / 3 noches</h3>
              <p className="mt-4 text-xl text-gray-300">
                Hotel 4 estrellas Strip de Las Vegas
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/20">
              <div className="text-6xl">🎟️</div>
              <h3 className="text-3xl font-bold mt-6">Entrada General Admission</h3>
              <p className="mt-4 text-xl text-gray-300">The Sphere</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/20">
              <div className="text-6xl">👯‍♀️</div>
              <h3 className="text-3xl font-bold mt-6">Experiencia con fans</h3>
              <p className="mt-4 text-xl text-gray-300">
                Vive el concierto con otros fans latinos
              </p>
            </div>
          </div>

          <button className="mt-16 bg-[#F6C443] hover:bg-[#FFD86A] text-black font-bold px-14 py-5 rounded-full text-2xl transition-all">
            Quiero mi viaje
          </button>
        </div>
      </section>

      {/* CUPOS */}
      <section className="bg-[#010726] py-24 px-6 border-t border-[#24335F] border-b">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-black uppercase">
              Cupos limitados
            </h2>

            <ul className="mt-10 space-y-4 text-2xl text-gray-200 leading-relaxed">
              <li>• Los kits son edición limitada</li>
              <li>• Los paquetes de viaje se están agotando rápido</li>
              <li>• Este es tu momento</li>
            </ul>
          </div>

          <div className="flex justify-center lg:justify-end">
            <button className="bg-[#F6C443] hover:bg-[#FFD86A] text-black font-black px-16 py-6 rounded-full text-3xl">
              Reserva ahora
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#00061F] py-20 px-6 text-center">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl md:text-6xl font-black">
            ¿Quiénes Somos?
          </h3>

          <div className="grid md:grid-cols-2 gap-20 mt-16">
            <div className="flex flex-col items-center">
              <img
                src="/BSB DreamTrip.png"
                alt="Nori"
                className="w-40 h-40 rounded-full object-cover border-4 border-[#F6C443]"
              />

              <h4 className="mt-6 text-4xl text-[#F6C443] italic">Nori</h4>

              <div className="flex gap-5 mt-5 text-3xl">
                <span>📸</span>
                <span>🎵</span>
                <span>👍</span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="/Viajes.png"
                alt="Caro"
                className="w-40 h-40 rounded-full object-cover border-4 border-[#F6C443]"
              />

              <h4 className="mt-6 text-4xl text-[#F6C443] italic">Caro</h4>

              <div className="flex gap-5 mt-5 text-3xl">
                <span>📸</span>
                <span>🎵</span>
                <span>👍</span>
              </div>
            </div>
          </div>

          <div className="mt-20 text-gray-400 text-lg">
            © 2026 BSB Fans Club Latino & BSB DreamTrip. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}

/*
====================================================
INSTRUCCIONES PARA SHOPIFY + GITHUB
====================================================

1. CREA UN REPOSITORIO EN GITHUB
--------------------------------
- Entra a GitHub
- New Repository
- Nombre: bsb-dreamtrip

2. SUBE ESTOS ARCHIVOS
--------------------------------
/public
  ├── Viajes.png
  └── BSB DreamTrip.png

/app
  └── page.jsx

3. SI USAS NEXT.JS
--------------------------------
npm install
npm run dev

4. PARA SHOPIFY
--------------------------------
Puedes:

A) Usar Shopify Hydrogen
B) Insertar el HTML dentro de una página custom
C) Convertir este React en una sección Liquid

5. FUENTES RECOMENDADAS
--------------------------------
- Montserrat
- Poppins
- Great Vibes

6. COLORES PRINCIPALES
--------------------------------
Azul oscuro: #020B2D
Dorado: #F6C443
Blanco: #FFFFFF

7. RESPONSIVE
--------------------------------
El diseño ya es responsive para:
- Desktop
- Tablet
- Mobile

8. BOTONES WHATSAPP
--------------------------------
Reemplaza:
https://wa.me/

por:
https://wa.me/573001112233

====================================================
*/
