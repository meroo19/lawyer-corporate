import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChessKing, faChess, faChessBishop, faChessKnight } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: (props: any) => <FontAwesomeIcon icon={faChessKing} {...props} />,
    title: "Corporate Law",
    description: "Comprehensive corporate legal services including M&A, corporate governance, and restructuring.",
  },
  {
    icon: (props: any) => <FontAwesomeIcon icon={faChess} {...props} />,
    title: "Litigation",
    description: "Strategic litigation and dispute resolution with a track record of successful outcomes.",
  },
  {
    icon: (props: any) => <FontAwesomeIcon icon={faChessBishop} {...props} />,
    title: "Compliance",
    description: "Regulatory compliance and risk management to protect your business interests.",
  },
  {
    icon: (props: any) => <FontAwesomeIcon icon={faChessKnight} {...props} />,
    title: "Business Advisory",
    description: "Strategic legal counsel for critical business decisions and transactions.",
  },
];

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-medium to-background opacity-50" />

      <div className="container relative z-10 px-6 md:px-12 mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ color: '#9ca3af' }}>
            Our Services
          </h2>
          <p className={`text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Delivering exceptional legal solutions across all aspects of corporate law
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative p-8 rounded-lg bg-card border border-border hover:border-[#1d2256] transition-all duration-700 hover:scale-105 hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              style={{
                transitionDelay: `${index * 100}ms`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-lg" />

              <div className="relative">
                <div className="w-14 h-14 mb-6 rounded-lg flex items-center justify-center group-hover:bg-[#1d2256] transition-all duration-500 group-hover:scale-110">
                  <service.icon className="w-7 h-7 text-[#adb2ba] transition-transform duration-500 group-hover:rotate-12" />
                </div>

                <h3 className="text-xl font-semibold mb-3 text-[#adb2ba] transition-colors duration-300 ">
                  {service.title}
                </h3>

                <p className="text-[#adb2ba] transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
