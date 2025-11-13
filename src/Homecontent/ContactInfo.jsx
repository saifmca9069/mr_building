import locationIcon from "../assets/location.png";
import supportIcon from "../assets/support-dark.png";
import messageIcon from "../assets/message-dark.png";
import bgBusiness from "../assets/bg-business.png";

const ContactInfo = () => {
  const info = [
    {
      img: locationIcon,
      title: "Address",
      desc: "805, Tower-B, Noida One Tower, Sec-62, Noida 201301",
    },
    {
      img: supportIcon,
      title: "Customers Support",
      desc: <a href="tel:+917065444646">+91-7065444646</a>,
    },
    {
      img: messageIcon,
      title: "Get In Touch",
      desc: (
        <>
          <a href="mailto:info@makbuildings.com">info@makbuildings.com</a>,{" "}
          <a href="mailto:makbuildingsystem@gmail.com">
            makbuildingsystem@gmail.com
          </a>
        </>
      ),
    },
  ];

  return (
    <section className="relative py-16">
      {/* Background with overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${bgBusiness})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-white/80" /> {/* overlay */}
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {info.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition transform hover:scale-105"
            >
              <div className="mb-4">
                <img
                  src={item.img}
                  alt={item.title}
                  className="mx-auto h-14 w-14 object-cover"
                />
              </div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">
                {item.title}
              </h4>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
