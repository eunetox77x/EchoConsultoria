import React from "react";
import { Card, AnimatedIcon } from "../ui";
import { useInView } from "../../hooks";
import { Rocket, Diamond, TrendingUp } from "lucide-react";

const DifferentialsSection = () => {
  const { elementRef, hasBeenInView } = useInView();

  const differentials = [
    {
      icon: <Rocket />,
      title: "Metodologia Inovadora",
      features: [
        "Previsões inteligentes",
        "Dashboards em tempo real",
        "Automação de processos",
        "Relatórios personalizados",
      ],
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: <Diamond />,
      title: "Atendimento Personalizado",
      features: [
        "Consultores dedicados",
        "Planos personalizados",
        "Suporte prioritário",
        "Reuniões estratégicas",
      ],
      color: "from-primary-500 to-primary-600",
      bgColor: "bg-primary-50",
    },
    {
      icon: <TrendingUp />,
      title: "Resultados Concretos",
      features: [
        "Análise de performance",
        "Otimização de processos",
        "Melhoria de indicadores",
        "Otimização de fluxo de caixa",
      ],
      color: "from-emerald-500 to-emerald-700",
      bgColor: "bg-emerald-50",
    },
  ];

  const DifferentialCard = ({ differential, index }) => {
    const delay = index * 200;

    return (
      <Card
        variant="default"
        className="p-8 text-center group relative overflow-hidden h-full"
        animate={true}
        delay={delay}
      >
        {/* Background Effect */}
        <div
          className={`absolute inset-0 ${differential.bgColor} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
        />

        {/* Icon */}
        <div className="relative z-10 mb-6">
          <div
            className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${differential.color} shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105 flex items-center justify-center`}
          >
            <div className="w-10 h-10 text-white flex items-center justify-center">
              {differential.icon}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
            {differential.title}
          </h3>

          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {differential.description}
          </p>

          {/* Features List */}
          <ul className="space-y-3">
            {differential.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-center justify-center text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-300"
              >
                <div
                  className={`w-2 h-2 rounded-full mr-3 bg-gradient-to-r ${differential.color} flex-shrink-0`}
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Hover Border Effect */}
        <div
          className={`absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary-200 transition-colors duration-300`}
        />

        {/* Number Badge */}
        <div
          className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br ${differential.color} text-white font-bold text-sm flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity duration-300`}
        >
          {index + 1}
        </div>
      </Card>
    );
  };

  const stats = [];

  const StatItem = ({ stat, index }) => (
    <div
      className={`text-center transform transition-all duration-1000 ${
        hasBeenInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${(index + 3) * 200}ms` }}
    >
      <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
        {stat.number}
        {stat.suffix}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400">
        {stat.label}
      </div>
    </div>
  );

  return (
    <section
      id="differentials"
      ref={elementRef}
      className="py-20 bg-gray-50 dark:bg-dark-900 relative overflow-hidden"
    >
      <div className="section-container relative z-10">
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
              Por que escolher a <span className="gradient-text">Echo?</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Três pilares fundamentais que nos diferenciam no mercado de
              consultoria financeira e garantem resultados excepcionais para
              nossos clientes
            </p>
          </div>
        </div>

        {/* Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {differentials.map((differential, index) => (
            <DifferentialCard
              key={index}
              differential={differential}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-100/10 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3e%3cpath d='m 60 0 l 0 60 m -60 0 l 60 0' fill='none' stroke='%236366f1' stroke-width='1'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23grid)' /%3e%3c/svg%3e")`,
          }}
        />
      </div>
    </section>
  );
};

export default DifferentialsSection;
