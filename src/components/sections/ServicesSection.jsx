import React from "react";
import { Card, Button, ArrowRightIcon } from "../ui";
import { useInView } from "../../hooks";
import { BarChart3, Target, Shield, GraduationCap } from "lucide-react";

const ServicesSection = () => {
  const { elementRef, hasBeenInView } = useInView();

  const services = [
    {
      icon: <BarChart3 className="w-full h-full" />,
      title: "Consultoria Financeira",
      features: [
        "Análise de fluxo de caixa",
        "Gestão de indicadores",
        "Planejamento orçamentário",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Target className="w-full h-full" />,
      title: "Planejamento Estratégico",
      features: [
        "Definição de metas",
        "Estratégias de crescimento",
        "Análise de cenários",
      ],
      color: "from-primary-500 to-primary-600",
    },
    {
      icon: <Shield className="w-full h-full" />,
      title: "Gestão de Riscos",
      features: [
        "Análise de riscos",
        "Planos de contingência",
        "Conformidade financeiro",
      ],
      color: "from-red-500 to-red-600",
    },
    {
      icon: <GraduationCap className="w-full h-full" />,
      title: "Mentoria Financeira",
      features: [
        "Treinamentos personalizados",
        "Workshops práticos",
        "Acompanhamento contínuo",
      ],
      color: "from-emerald-500 to-emerald-700",
    },
  ];

  const ServiceCard = ({ service, index }) => {
    const delay = index * 200;

    return (
      <Card
        variant="default"
        className="p-6 h-full group cursor-pointer relative overflow-hidden"
        animate={true}
        delay={delay}
      >
        {/* Background Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
        />

        {/* Icon */}
        <div className="mb-6">
          <div
            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 flex items-center justify-center`}
          >
            <div className="w-10 h-10 text-white flex items-center justify-center">
              {service.icon}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
            {service.title}
          </h3>

          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
            {service.description}
          </p>

          {/* Features */}
          <ul className="space-y-2 mb-6">
            {service.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-center text-sm text-gray-600 dark:text-gray-400"
              >
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Button
            variant="ghost"
            size="sm"
            icon={<ArrowRightIcon />}
            iconPosition="right"
            className="group/btn text-primary-600 hover:text-primary-700 p-0 h-auto font-medium"
          >
            <span className="group-hover/btn:mr-1 transition-all duration-200">
              Saiba mais
            </span>
          </Button>
        </div>

        {/* Hover Effect Border */}
        <div
          className={`absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary-200 transition-colors duration-300`}
        />
      </Card>
    );
  };

  return (
    <section
      id="services"
      ref={elementRef}
      className="py-20 bg-gray-50 dark:bg-dark-900"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className={`transform transition-all duration-1000 ${
              hasBeenInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Como podemos <span className="gradient-text">transformar</span>{" "}
              sua empresa
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Soluções personalizadas que se adaptam às necessidades únicas do
              seu negócio, combinando expertise tradicional com inovação
              tecnológica
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transform transition-all duration-1000 delay-800 ${
            hasBeenInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Precisa de uma solução personalizada?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Cada empresa é única. Vamos conversar sobre suas necessidades
              específicas e criar uma estratégia sob medida para o seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() =>
                  window.open(
                    "https://calendly.com/suporteechoconsultoria/new-meeting",
                    "_blank"
                  )
                }
              >
                Agendar Consultoria Gratuita
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Conversar com Especialista
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
      </div>
    </section>
  );
};

export default ServicesSection;
