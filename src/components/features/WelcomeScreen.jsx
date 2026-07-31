import React from "react";
import fondo1 from "../../assets/images/fondo1.jpeg";

const WelcomeScreen = ({ onOpenInvitation }) => {
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${fondo1})`,
      }}
    >
      <div className="absolute inset-0 bg-white/5"></div>
      <div className="relative z-10 w-full px-6 flex flex-col items-center text-center">
       <h1 className="text-5xl font-bold text-white drop-shadow-xl">¡Hola! 👋</h1>

        <p className="mt-4 text-lg text-white drop-shadow-md">Hay dos momentos muy especiales que queremos compartir contigo.</p>

        <button
          className="mt-8 px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-blue-700 transition"
          onClick={onOpenInvitation}
        >
          Oprime aquí para descubrirlos
        </button>
      </div>
    </section>
  );
};

export default WelcomeScreen;
