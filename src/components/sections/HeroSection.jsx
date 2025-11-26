import React from "react";
import { Button, AnimatedIcon, PlayIcon, RocketIcon } from "../ui";
import { useInView } from "../../hooks";

const HeroSection = () => {
  const { elementRef, hasBeenInView } = useInView();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const FloatingElement = ({ delay = 0, className = "" }) => (
    <div
      className={`absolute ${className}`}
      style={{
        animation: `float 7s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    />
  );

  return (
    <section
      id="hero"
      ref={elementRef}
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-white dark:from-dark-900 dark:to-dark-950"
    >
      <div className="absolute inset-0 bg-hero-pattern opacity-50" />

      {/* SHAPES PEQUENOS DE FUNDO (mantive os seus) */}
      <FloatingElement delay={0} className="top-32 left-10 opacity-20">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-200 to-primary-300" />
      </FloatingElement>

      <FloatingElement delay={1} className="top-40 right-20 opacity-20">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-100 to-primary-200 rotate-45" />
      </FloatingElement>

      {/* CONTEÚDO */}
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* TEXTO */}
          <div className="text-center lg:text-left">
            <div
              className={`transform transition-all duration-1000 ${
                hasBeenInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6 animate-pulse">
                <AnimatedIcon
                  icon={<RocketIcon />}
                  size="sm"
                  animation="bounce"
                  className="mr-2"
                />
                Transformação Digital Financeira
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
                Traga sua empresa para o{" "}
                <span className="gradient-text">futuro da consultoria</span>{" "}
                financeira com a Echo
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
                Unimos tecnologia, proximidade e análise estratégica para
                transformar a gestão financeira do seu negócio
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={() => scrollToSection("services")}
                  size="lg"
                  className="shadow-2xl hover:shadow-primary-500/25"
                >
                  Conhecer Agora
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  icon={<PlayIcon />}
                  onClick={() =>
                    window.open(
                      "https://calendly.com/suporteechoconsultoria/new-meeting",
                      "_blank"
                    )
                  }
                >
                  Agendar Consultoria
                </Button>
              </div>
            </div>
          </div>

          {/*  FORMAS GEOMÉTRICAS ABSTRATAS */}
          <div
            className={`relative w-full flex items-center justify-center transform transition-all duration-1000 delay-300 ${
              hasBeenInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            {/* Forma 1 — MAIOR */}
            <div
              className="
                absolute 
                w-[380px]
                h-[380px]
                bg-gradient-to-br 
                from-primary-300/50 
                to-primary-500/40
                rounded-[60%_40%_70%_30%/45%_55%_35%_65%]
                blur-2xl
                animate-[float_10s_ease-in-out_infinite]
              "
            />

            {/* Forma 2 — MENOR */}
            <div
              className="
                absolute 
                w-[260px]
                h-[260px]
                bg-gradient-to-br 
                from-primary-200/40 
                to-primary-400/30
                rounded-[40%_60%_35%_65%/60%_40%_70%_30%]
                blur-xl
                animate-[float_14s_ease-in-out_infinite]
              "
              style={{ animationDelay: "3s" }}
            />

            {/* Aqui mantém a estrutura pra centralizar */}
            <div className="relative w-[400px] h-[400px]" />
          </div>
        </div>
      </div>

      {/* seta pra baixo */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-300 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
