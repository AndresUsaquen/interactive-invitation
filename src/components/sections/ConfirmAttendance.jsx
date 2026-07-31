import { eventData } from "../../data/eventData";
import confirmar from "../../assets/images/confirmar.jpeg";

const ConfirmAttendance = () => {
  function confirmAttendance() {
    window.open(eventData.whatsAppUrl);
  }

  return (
    <section
      className="relative w-full pt-16 pb-12 flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${confirmar})`,
      }}
    >
      <div className="absolute inset-0 bg-white/5"></div>
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-5xl font-bold text-[#F4CB00] font-bold">
          Confirma tu asistencia
        </h2>

        <p className="mt-4 text-black text-lg md:text-xl font-bold">
          
          ¡Tu presencia es muy importante para nosotros!
          <br/> Nos encantaría
          compartir este día contigo ❤️ 
        </p>

        <button
          onClick={confirmAttendance}
          className="mt-6 bg-green-600 text-white px-6 py-4 rounded-xl hover:bg-green-700 transition"
        >
          Confirmar asistencia
        </button>
      </div>
    </section>
  );
};

export default ConfirmAttendance;
