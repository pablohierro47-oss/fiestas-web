'use client';

import React, { useState, useEffect } from 'react';

// --- CONFIGURACIÓN DE AVISOS ---
const avisos = [
  "🎪 ¡Habrá carpa instalada en la plaza!",
  "🍻 Servicio de barra disponible durante todas las fiestas",
];

// --- CONFIGURACIÓN DE FOTOS REALES ---
const fotosGaleria = [
  { src: "/tronzon.jpg.jpeg", pie: "Corte con Tronzón" },
  { src: "/rana1.jpg.jpeg", pie: "Campeonato de Rana" },
  { src: "/toro.jpg.jpeg", pie: "El Toro Mecánico" },
  { src: "/charanga.jpg.jpeg", pie: "Charangas y Música" },
  { src: "/DeportesRurales2.jpeg", pie: "Deportes Rurales" },
  { src: "/Verbena.jpeg", pie: "Verbena" },
  { src: "/Procesion.jpeg", pie: "Procesion" },
  { src: "/DeportesRurales.jpeg", pie: "Deportes Rurales" },
  { src: "/Precesion2.jpg.jpeg", pie: "Procesion" },
  { src: "/Precesion3.jpeg", pie: "Procesion" },
];

// Enlaces GPS
const urlIglesia = "https://www.google.com/maps/search/?api=1&query=Parroquia+San+Juan+Evangelista+Cerdigo&query_place_id=ChIJuxExg3jtTg0RM2ffUqBd1fs";
const urlCentroCultural = "https://www.google.com/maps/search/?api=1&query=Centro+Cultural+Cerdigo&query_place_id=ChIJ_Zbl0gXtTg0RNJuhrw5AHF8";
const iframeSateliteUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d725.1018598762512!2d-3.268710230358826!3d43.39971639818816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4eed003f2c13ed%3A0x7f1c400eaf119bd3!2sCentro%20Cultural%20Cerdigo!5e1!3m2!1ses!2ses!4v1714000000000!5m2!1ses!2ses&maptype=satellite";

const programa = [
  {
    dia: "Viernes", fecha: "15 de Mayo",
    eventos: [
      { hora: "12:00 h", titulo: "Misa de San Isidro", lugar: "Iglesia de San Juan Evangelista", icon: "🌾" },
      { hora: "19:00 h", titulo: "Concurso de rana", lugar: "Plaza", icon: "🐸" },
      { hora: "20:00 h", titulo: "Deportes rurales", lugar: "Plaza", icon: "🚜" },
      { hora: "22:30 h", titulo: "Concierto: DIRECTO COVER", lugar: "Escenario", icon: "🎸" },
    ]
  },
  {
    dia: "Sábado", fecha: "16 de Mayo",
    eventos: [
      { hora: "11:00 h", titulo: "Hinchables", lugar: "Plaza", icon: "🏰" },
      { hora: "13:30 h", titulo: "L' Ábrigu + Quesos y Sidra de Cantabria", lugar: "Barra", icon: "🎻" },
      { hora: "16:00 h", titulo: "Hinchables y Karts", lugar: "Plaza", icon: "🏎️" },
      { hora: "18:00 h", titulo: "Peña los Mezclaos", lugar: "Plaza", icon: "🥳" },
      { hora: "20:00 h", titulo: "Toro mecánico", lugar: "Plaza", icon: "🐂" },
      { hora: "20:30 h", titulo: "Romería + Chorizos", lugar: "Plaza", icon: "💃" },
      { hora: "Descanso", titulo: "BINGO con la Gran Yolanda", lugar: "Escenario", icon: "🎱" },
      { hora: "00:30 h", titulo: "Verbena: A BAILAR", lugar: "Plaza", icon: "✨" },
    ]
  },
  {
    dia: "Domingo", fecha: "17 de Mayo",
    eventos: [
      { hora: "12:15 h", titulo: "Procesión (Coro Columba)", lugar: "Iglesia de San Juan Evangelista", icon: "🎶" },
      { hora: "13:30 h", titulo: "Mojarras a la Plancha", lugar: "Escenario", icon: "🐟" },
      { hora: "14:00 h", titulo: "Degustación de carne", lugar: "Barra", icon: "🥩" },
      { hora: "15:00 h", titulo: "BINGO Final", lugar: "Escenario", icon: "🎁" },
    ]
  }
];

export default function Home() {
  const [diaActivo, setDiaActivo] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ dias: 0, horas: 0, mins: 0, segs: 0 });
  const [weather, setWeather] = useState<{ temp: number; icon: string; texto: string } | null>(null);
  
  // Estado para la ampliación de fotos de la galería
  const [fotoAmpliada, setFotoAmpliada] = useState<string | null>(null);

  // NUEVO: Estado para controlar si se muestran todas las fotos
  const [verMasFotos, setVerMasFotos] = useState(false);

  // Función para generar el enlace de Google Calendar
  const añadirACalendario = () => {
    const titulo = encodeURIComponent("¡EMPIEZAN LAS FIESTAS DE CERDIGO! 🍻🌾");
    const detalles = encodeURIComponent("Consulta el programa completo en: https://fiestas-web.vercel.app");
    const lugar = encodeURIComponent("Plaza de Cerdigo, Cantabria");
    // Fechas en formato YYYYMMDDTHHMMSSZ (UTC)
    const inicio = "20260515T100000Z"; 
    const fin = "20260517T220000Z";
    
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${titulo}&dates=${inicio}/${fin}&details=${detalles}&location=${lugar}&sf=true&output=xml`;
    window.open(url, '_blank');
  };

// Clima (Mejorado para detectar todos los tipos de lluvia y tormenta)
  useEffect(() => {
    async function getClima() {
      try {
        const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=43.4116&longitude=-3.2533&current_weather=true");
        const data = await res.json();
        const code = data.current_weather.weathercode;
        
        let emoji = "☁️"; 
        let texto = "Nublado";
        
        if (code === 0) { 
          emoji = "☀️"; texto = "Soleado"; 
        }
        else if (code >= 1 && code <= 3) { 
          emoji = "🌤️"; texto = "Despejado"; 
        }
        else if (code === 45 || code === 48) { 
          emoji = "🌫️"; texto = "Niebla"; 
        }
        // Códigos del 51 al 67 son lloviznas y lluvia normal. Del 80 al 82 son chubascos fuertes.
        else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) { 
          emoji = "🌧️"; texto = "Lloviendo"; 
        }
        // Códigos 71 al 77 son nieve
        else if (code >= 71 && code <= 77) { 
          emoji = "❄️"; texto = "Nieve"; 
        }
        // Códigos 95, 96 y 99 son tormentas
        else if (code >= 95 && code <= 99) { 
          emoji = "⛈️"; texto = "Tormenta"; 
        }

        setWeather({ temp: Math.round(data.current_weather.temperature), icon: emoji, texto: texto });
      } catch (e) { 
        console.error("Error clima"); 
      }
    }
    getClima();
  }, []);

  // Contador
  useEffect(() => {
    const target = new Date("May 15, 2026 12:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;
      if (distance < 0) { clearInterval(interval); return; }
      setTimeLeft({
        dias: Math.floor(distance / (1000 * 60 * 60 * 24)),
        horas: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        segs: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#f0f9f0] text-[#0f3d3e] font-sans pb-20 overflow-x-hidden">
      
      {/* CABECERA */}
      <section className="bg-white border-b-8 border-[#2d5a27] pt-12 pb-12 px-6 shadow-2xl text-center relative overflow-hidden">
        
        {/* ESCUDO DE FONDO (MARKA DE AGUA) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.20] pointer-events-none z-0">
          <img src="/EscudoCerdigo.png" alt="Escudo de Cerdigo Marca de Agua" className="w-full max-w-lg h-auto" />
        </div>

        {/* CONTENIDO DE CABECERA (Z-10 para estar sobre el escudo) */}
        <div className="relative z-10">
          {/* CARTEL PINCHABLE PARA DESCARGAR */}
          <div className="max-w-[280px] mx-auto mb-2 rounded-3xl overflow-hidden shadow-2xl border-4 border-[#1e3a8a] rotate-1 group cursor-pointer active:scale-95 transition-transform">
            <a href="/cartel-cerdigo.jpg" download="Cartel-San-Isidro-Cerdigo.jpg" title="Click para descargar cartel">
              <img src="/cartel-cerdigo.jpg" alt="San Isidro Cerdigo" className="w-full h-auto group-hover:opacity-90 transition-opacity" />
            </a>
          </div>
          <p className="text-[10px] font-bold text-[#1e3a8a] animate-pulse mb-6 uppercase tracking-tighter italic">👆 Toca el cartel para descargarlo</p>

          <h1 className="text-6xl md:text-8xl font-black italic mb-2 text-[#1e3a8a]">SAN ISIDRO</h1>
          <p className="text-[#2d5a27] font-black text-2xl uppercase tracking-[0.4em] mb-4">15, 16 y 17 de Mayo</p>
          
          {weather && (
            <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full border border-emerald-100 shadow-lg mb-6">
              <span className="text-3xl">{weather.icon}</span>
              <div className="text-left">
                <span className="block font-black text-xl">{weather.temp}°C</span>
                <span className="text-[10px] font-bold uppercase text-[#2d5a27] opacity-60">{weather.texto} en Cerdigo</span>
              </div>
            </div>
          )}

          {/* CONTADOR O MENSAJE DE FIESTA */}
          {timeLeft.dias + timeLeft.horas + timeLeft.mins + timeLeft.segs > 0 ? (
            <div className="space-y-6">
              <div className="flex justify-center gap-3">
                {Object.entries(timeLeft).map(([label, value]) => (
                  <div key={label} className="bg-[#1e3a8a] text-white p-3 rounded-2xl min-w-[70px] shadow-lg border-b-4 border-blue-900">
                    <span className="block text-2xl font-black">{value}</span>
                    <span className="text-[10px] uppercase font-bold opacity-70">{label}</span>
                  </div>
                ))}
              </div>
              {/* BOTÓN CALENDARIO */}
              <button 
                onClick={añadirACalendario}
                className="bg-white text-[#1e3a8a] border-2 border-[#1e3a8a] px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-md hover:bg-blue-50 transition-colors flex items-center gap-2 mx-auto"
              >
                Recordarme las fiestas 🔔
              </button>
            </div>
          ) : (
            <div className="mb-8 animate-bounce">
              <span className="bg-[#2d5a27] text-white px-8 py-4 rounded-full text-2xl font-black shadow-2xl inline-block border-4 border-white">
                ¡YA ESTAMOS EN FIESTAS! 🍻🌾
              </span>
            </div>
          )}

          {/* TABLÓN DE ANUNCIOS */}
          <div className="max-w-md mx-auto transform -rotate-1 mt-8">
            <div className="bg-amber-100 p-6 shadow-xl border-l-4 border-amber-400 relative">
              <div className="absolute top-2 right-2 text-2xl opacity-30">📌</div>
              <h3 className="text-left font-black text-amber-800 text-sm uppercase mb-3 border-b border-amber-200 pb-1">Tablón de anuncios</h3>
              <ul className="text-left space-y-3">
                {avisos.map((aviso, i) => (
                  <li key={`aviso-${i}`} className="text-sm font-bold text-amber-900 leading-tight">{aviso}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NAVEGACIÓN DÍAS */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl py-4 px-4 flex gap-2 max-w-md mx-auto mt-4 rounded-b-3xl shadow-md">
        {programa.map((p, i) => (
          <button key={p.dia} onClick={() => setDiaActivo(i)}
            className={`flex-1 py-4 rounded-2xl font-black transition-all ${
              diaActivo === i ? 'bg-[#2d5a27] text-white shadow-xl scale-105' : 'bg-blue-50 text-[#1e3a8a]'
            }`}>
            {p.dia}
          </button>
        ))}
      </nav>

      {/* PROGRAMA */}
      <section className="max-w-xl mx-auto px-4 mt-12">
        <div className="space-y-4">
          {programa[diaActivo].eventos.map((ev, i) => {
            const esIglesia = ev.lugar.toLowerCase().includes("iglesia");
            const linkMapa = esIglesia ? urlIglesia : urlCentroCultural;
            return (
              <a key={ev.titulo} href={linkMapa} target="_blank" rel="noopener noreferrer"
                className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-[#2d5a27] flex items-center gap-6 block hover:shadow-xl transition-all"
              >
                <div className="text-3xl bg-emerald-50 w-16 h-16 flex items-center justify-center rounded-2xl">
                  {ev.icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-black text-[#2d5a27] text-sm uppercase">{ev.hora}</span>
                    <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded-md">📍 {ev.lugar}</span>
                  </div>
                  <h4 className="text-xl font-bold text-[#1e3a8a]">{ev.titulo}</h4>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* SECCIÓN GALERÍA CON CLICK PARA AMPLIAR */}
      <section className="max-w-4xl mx-auto px-6 mt-20">
        <h2 className="text-3xl font-black text-[#1e3a8a] text-center mb-8 uppercase italic tracking-tighter">📸 Recuerdos de Fiestas</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* Mostramos todas las fotos si 'verMasFotos' es true, sino solo las 4 primeras */}
          {(verMasFotos ? fotosGaleria : fotosGaleria.slice(0, 4)).map((foto, i) => (
            <div 
              key={foto.src} 
              onClick={() => setFotoAmpliada(foto.src)}
              className="bg-white p-3 shadow-lg transform hover:scale-105 hover:z-10 transition-all rotate-[-1deg] even:rotate-[2deg] border border-gray-100 cursor-zoom-in"
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-2">
                <img src={foto.src} alt={foto.pie} loading="lazy" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <p className="text-[9px] font-bold text-center text-gray-500 uppercase italic leading-tight">{foto.pie}</p>
            </div>
          ))}
        </div>

        {/* Botón Ver Más (Solo aparece si hay más de 4 fotos) */}
        {fotosGaleria.length > 4 && (
          <div className="text-center mt-8">
            <button 
              onClick={() => setVerMasFotos(!verMasFotos)}
              className="bg-[#2d5a27] text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-lg hover:scale-105 transition-transform"
            >
              {verMasFotos ? "Ver menos 👆" : "Ver más fotos 📸"}
            </button>
          </div>
        )}
      </section>

      {/* MODAL PARA VER FOTO EN GRANDE */}
      {fotoAmpliada && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in duration-300"
          onClick={() => setFotoAmpliada(null)}
        >
          <button className="absolute top-6 right-6 text-white text-5xl font-light hover:text-emerald-400">×</button>
          <img 
            src={fotoAmpliada} 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain border-4 border-white/10" 
            alt="Foto ampliada"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* SECCIÓN: CÓMO LLEGAR Y APARCAMIENTO */}
      <section className="max-w-xl mx-auto px-4 mt-16 mb-12">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-emerald-100">
          <h3 className="text-2xl font-black text-[#1e3a8a] text-center mb-6 uppercase italic tracking-tighter">
            🚗 Guía de Acceso
          </h3>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="text-2xl bg-blue-50 w-12 h-12 flex items-center justify-center rounded-2xl shrink-0">🅿️</div>
              <div>
                <h4 className="font-bold text-[#0f3d3e] text-sm uppercase">Aparcamiento</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Se recomienda aparcar en las zonas habilitadas cerca de la CALLE PRINCIPAL DEL PUEBLO. Por favor, <strong>no bloquees accesos a viviendas</strong> ni garajes de los vecinos.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-2xl bg-emerald-50 w-12 h-12 flex items-center justify-center rounded-2xl shrink-0">🚌</div>
              <div>
                <h4 className="font-bold text-[#0f3d3e] text-sm uppercase">Castro-Bus</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  La línea de transporte urbano tiene parada en la entrada de Cerdigo. Es la opción más cómoda para disfrutar de la fiesta sin preocuparse del coche.
                </p>
                <button 
                  onClick={() => setFotoAmpliada('/HorarioBus.jpg')}
                  className="mt-3 bg-[#1e3a8a] text-white text-[10px] font-black px-4 py-2 rounded-full shadow-md hover:bg-[#2d5a27] transition-colors uppercase tracking-widest"
                >
                  Ver Horarios 📋
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-2xl bg-orange-50 w-12 h-12 flex items-center justify-center rounded-2xl shrink-0">🚶‍♂️</div>
              <div>
                <h4 className="font-bold text-[#0f3d3e] text-sm uppercase">Vecinos de Cerdigo</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Si vives en el pueblo, <strong>baja caminando</strong>. Ganarás en tranquilidad y ayudarás a que no se colapse la zona de la plaza.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-red-50 rounded-2xl border border-red-100">
            <p className="text-[10px] text-red-600 font-bold text-center uppercase leading-tight">
              ⚠️ Respeta las señales y las indicaciones de la organización para que todos disfrutemos de San Isidro.
            </p>
          </div>
        </div>
      </section>

      {/* MAPA INTERACTIVO */}
      <section className="py-16 px-4 mt-12 bg-white/50 border-t border-emerald-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black text-[#1e3a8a] mb-2 uppercase italic">Plaza de Cerdigo</h2>
          <p className="text-sm font-bold text-[#2d5a27] mb-8 italic text-center">Lugar, Bo. Cerdigo, 13D, 39798, Cantabria</p>
          <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white h-[450px] relative group">
            <iframe src={iframeSateliteUrl} title="Mapa de la Plaza de Cerdigo" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
            <a href={urlCentroCultural} target="_blank" className="absolute bottom-6 right-6 bg-[#1e3a8a] text-white px-8 py-4 rounded-full font-black shadow-2xl">IR A LA PLAZA 🛰️</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-8 py-16 bg-[#0f3d3e] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-emerald-400 font-black uppercase tracking-[0.5em] text-xs mb-8">Cerdigo 2026</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-40 text-[11px] font-bold tracking-widest uppercase text-center">
            <p className="border-t border-white/10 pt-4">Centro Cultural de Cerdigo</p>
            <p className="border-t border-white/10 pt-4">S.C.R. Cerdigo</p>
            <p className="border-t border-white/10 pt-4">Ayto. Castro-Urdiales</p>
          </div>
        </div>
      </footer>

      {/* BOTÓN WHATSAPP */}
      <div className="fixed bottom-6 right-6 z-[60]">
        <a href="https://api.whatsapp.com/send?text=¡Mira el programa de San Isidro Cerdigo 2026! 🌾🌊 https://fiestas-web.vercel.app" target="_blank" rel="noopener noreferrer"
          aria-label="Compartir en WhatsApp"
          className="bg-[#25D366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform animate-bounce"
        >
          <span className="text-3xl">📱</span>
        </a>
      </div>

    </main>
  );
}