import { eventData } from "../../data/eventData";
import ubicacion from "../../assets/images/ubicacion.jpeg";

const EventLocation = () => {
  return (
    <section
  className="relative w-full py-8 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${ubicacion})`,
  }}
>
  <div className="max-w-5xl mx-auto  px-4">
    <h2 className="title-font text-5xl md:text-6xl lg:text-5xl mb-2 font-bold text-center text-[#D69433] font-bold">
      Ubicación
    </h2>

    <div className="grid grid-cols-2 gap-4 justify-items-center">

      {/* Ceremonia */}
      <div className="w-[85%] bg-blue-200 rounded-xl shadow-md p-4 text-center">
        <h3 className="text-lg md:text-xl font-bold text-blue-800">
          ⛪ Ceremonia
        </h3>

        <p className="mt-2 text-base md:text-lg font-semibold text-slate-700">
          {eventData.venue}
        </p>

        <p className="mt-2 text-sm text-gray-600">
          {eventData.address}
        </p>

        <p className="mt-2 text-sm text-gray-600">
          🕒 {eventData.eventTime}
        </p>

        <button
          onClick={() => window.open(eventData.mapUrl)}
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Así puedes llegar
        </button>
      </div>

      {/* Recepción */}
      <div className="w-[85%] bg-blue-200 rounded-xl shadow-md p-4 text-center">
        <h3 className="text-lg md:text-xl font-bold text-blue-800">
          🎉 Recepción
        </h3>

        <p className="mt-2 text-base md:text-lg font-semibold text-slate-700">
          {eventData.receptionVenue}
        </p>

        <p className="mt-2 text-sm text-gray-600">
          {eventData.receptionAddress}
        </p>

        <p className="mt-2 text-sm text-gray-600">
          🕒 {eventData.receptionTime}
        </p>

        <button
          onClick={() => window.open(eventData.receptionMapUrl)}
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Así puedes llegar
        </button>
      </div>

    </div>
  </div>
</section>
  );
};

export default EventLocation;
