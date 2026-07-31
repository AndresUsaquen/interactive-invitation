

import Hero from "../sections/Hero";
import EventLocation from "../sections/EventLocation";
import Countdown from "../sections/Countdown";

import Footer from "../sections/Footer";
import ConfirmAttendance from "../sections/ConfirmAttendance";

const Invitation = () => {
  return (
    <div>
     
      <Hero />
      <EventLocation />
      <ConfirmAttendance />
      <Countdown />
      <Footer />
    </div>
  );
};

export default Invitation;
