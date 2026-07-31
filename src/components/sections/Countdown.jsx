import { useState, useEffect } from "react";
import { eventData } from "../../data/eventData";
import gracias from "../../assets/images/gracias.jpeg";

const Countdown = () => {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  
  const [eventStarted, setEventStarted] = useState(false);

  function updateCountdown() {
   const eventDate = new Date(eventData.eventDate);
    const currentDate = new Date();
    const timeRemaining = eventDate - currentDate;

    // Si el evento ya comenzó
    if (timeRemaining <= 0) {
      setEventStarted(true);

      setCountdown({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      });

      return;
    }

    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
      (timeRemaining % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
      (timeRemaining % (1000 * 60)) / 1000
    );

    setCountdown({
      days,
      hours,
      minutes,
      seconds,
    });
  }

  useEffect(() => {
    updateCountdown();

    const interval = setInterval(() => {
      updateCountdown();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Cuando el evento ya inició
  if (eventStarted) {
    return (
      <section className="w-full px-6 py-12 bg-white text-center">
        <h2 className="text-4xl font-bold text-slate-800">
          🎉 ¡Hoy es el gran día!
        </h2>

        <p className="mt-4 text-lg text-slate-600">
          Esperamos que disfrutes este momento tan especial junto a nosotros.
        </p>
      </section>
    );
  }

  return (
    <section className="w-full px-6 py-12 bg-white"
    style={{
            backgroundImage: `url(${gracias})`,
          }}>
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800">
        ¡Ya falta poco!
      </h2>
      <h3 className="mt-3 text-base md:text-lg text-center text-slate-600 max-w-3xl mx-auto text-[#0096E3] font-bold">
        Cada día nos acerca más a celebrar el Bautizo y el primer año de Gael Smith
      </h3>

      <div className="max-w-4xl mx-auto grid grid-cols-4 gap-3">

        <div className="bg-slate-100 rounded-2xl shadow-md p-3 flex flex-col items-center">
          <h3 className="text-2xl md:text-4xl font-bold text-slate-800">
            {countdown.days.toString().padStart(2, "0")}
          </h3>

          <p className="mt-2 text-sm md:text-base uppercase tracking-wide text-slate-600">
            Días
          </p>
        </div>

        <div className="bg-slate-100 rounded-2xl shadow-md p-3 flex flex-col items-center">
          <h3 className="text-2xl md:text-4xl font-bold text-slate-800">
            {countdown.hours.toString().padStart(2, "0")}
          </h3>

          <p className="mt-2 text-sm md:text-base uppercase tracking-wide text-slate-600">
            Horas
          </p>
        </div>

        <div className="bg-slate-100 rounded-2xl shadow-md p-3 flex flex-col items-center">
          <h3 className="text-2xl md:text-4xl font-bold text-slate-800">
            {countdown.minutes.toString().padStart(2, "0")}
          </h3>

          <p className="mt-2 text-sm md:text-base uppercase tracking-wide text-slate-600">
            Minutos
          </p>
        </div>

        <div className="bg-slate-100 rounded-2xl shadow-md p-3 flex flex-col items-center">
          <h3 className="text-2xl md:text-4xl font-bold text-slate-800">
            {countdown.seconds.toString().padStart(2, "0")}
          </h3>

          <p className="mt-2 text-sm md:text-base uppercase tracking-wide text-slate-600">
            Segundos
          </p>
        </div>

      </div>
    </section>
  );
};

export default Countdown;
