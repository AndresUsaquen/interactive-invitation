import { eventData } from "../../data/eventData";
const Footer = () => {
  return (
    <footer className=" w-full px-6 py-4 bg-[#F4CB00]">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xl md:text-2xl text-slate-700">
          {eventData.closingMessage}
        </p>

        <p className="mt-2 mb-8 text-lg font-semibold text-slate-800">
          {eventData.signature}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
