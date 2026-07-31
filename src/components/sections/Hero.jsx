import Gael from "../../assets/images/Gael.jpeg";
import { eventData } from "../../data/eventData";
import fondo2 from "../../assets/images/fondo2.jpeg";

const Hero = () => {
  return (
    <section
      className="relative py-20 w-full flex items-center justify-center bg-cover bg-[center_top] bg-no-repeat"
      style={{
        backgroundImage: `url(${fondo2})`,
      }}
    >
      <div className="absolute inset-0 bg-white/5"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-12 flex flex-col items-center">
        <div className="hero-image w-60 md:w-72 lg:w-80">
          <img
            src={Gael}
            alt="Foto del homenajeado"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        <div className="hero-content max-w-3xl border-red-500  flex flex-col items-center text-center gap-4 mt-6 md:mt-8">
          <h2
  className="text-3xl md:text-4xl font-bold text-center"
  style={{ color: "#71A260" }}
>
  ¡Un doble motivo para celebrar!
</h2>
          <p className="body-font max-w-xl text-base md:text-lg text-center text-[#0096E3] font-semibold">
             Con la bendición de Dios,
            celebramos el Bautizo y el primer año de
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800"style={{ color: "#D69433" }}>
           🎉  {eventData.name} 🎉 
          </h1>

          <p className="text-base md:text-lg text-[#0096E3] font-semibold">
            Tu presencia hará aún más especial este día tan significativo para
            nuestra familia.
          </p>

          <p className="body-font text-base md:text-lg text-gray-800 font-semibold">
            {eventData.displayDate}
          </p>
        </div>

        <div className="hero-scroll mt-8 md:mt-10 text-3xl text-gray-500">
          <span>↓</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
