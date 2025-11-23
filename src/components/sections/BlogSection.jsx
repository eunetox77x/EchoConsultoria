import React from "react";
import { Card, Button, ArrowRightIcon } from "../ui";
import { useInView, useCarousel } from "../../hooks";
import {
  Monitor,
  Target,
  TrendingUp,
  Bot,
  Leaf,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const BlogSection = () => {
  const { elementRef, hasBeenInView } = useInView();

  const blogPosts = [
    {
      title: "Transformação Digital na Gestão Financeira",
      excerpt:
        "Explore como a tecnologia revoluciona os processos financeiros.",
      category: "Tecnologia",
      icon: Monitor,
    },
    {
      title: "Metodologias Inovadoras de Consultoria",
      excerpt:
        "Abordagens modernas para otimização de resultados empresariais.",
      category: "Metodologia",
      icon: Target,
    },
    {
      title: "Cases de Sucesso Empresarial",
      excerpt: "Análise de estratégias implementadas em diferentes setores.",
      category: "Cases",
      icon: TrendingUp,
    },
    {
      title: "Bots Automatizando Negócios",
      excerpt:
        "Como os bots estão transformando a tomada de decisões corporativas.",
      category: "Bot",
      icon: Bot,
    },
    {
      title: "Sustentabilidade Financeira",
      excerpt: "Práticas sustentáveis na gestão financeira empresarial.",
      category: "Sustentabilidade",
      icon: Leaf,
    },
  ];

  const BlogCard = ({ post, index }) => {
    const delay = index * 100;

    return (
      <Card
        variant="default"
        className="group cursor-pointer overflow-hidden flex-shrink-0 w-96 md:w-80"
        animate={true}
        delay={delay}
      >
        {/* Icon Header */}
        <div className="relative overflow-hidden">
          <div className="bg-gradient-to-br from-primary-200 to-primary-300 h-28 flex items-center justify-center">
            <post.icon className="w-8 h-8 text-primary-700" />
          </div>
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-primary-600 text-xs font-medium rounded-full">
              {post.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title */}
          <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-2 text-base group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300 leading-tight">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3 line-clamp-2">
            {post.excerpt}
          </p>

          {/* Read More */}
          <div className="flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors duration-300 text-sm">
            <div className="w-3 h-3 flex-shrink-0">
              <ArrowRightIcon />
            </div>
            <div className="ml-1 w-0 group-hover:w-3 h-0.5 bg-primary-600 transition-all duration-300" />
          </div>
        </div>

        {/* Hover Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-transparent transition-all duration-300" />
      </Card>
    );
  };

  const {
    currentSlide,
    maxSlide,
    nextSlide,
    prevSlide,
    goToSlide,
    getTranslateX,
  } = useCarousel(blogPosts.length, { mobile: 1, tablet: 2, desktop: 3 });

  const categories = [
    "Tecnologia",
    "Metodologia",
    "Cases",
    "Bots",
    "Sustentabilidade",
  ];

  return (
    <section
      id="blog"
      ref={elementRef}
      className="py-20 bg-white dark:bg-dark-950"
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
              <BookOpen className="w-4 h-4 mr-2" />
              Conhecimento & Pesquisa
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Conteúdos que demonstram nossa{" "}
              <span className="gradient-text">expertise</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Explore nossos estudos e metodologias em consultoria financeira,
              inovação tecnológica e transformação empresarial
            </p>

            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950 rounded-full border border-gray-200 dark:border-gray-600 hover:border-primary-200 dark:hover:border-primary-600 transition-all duration-200"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative mb-12">
          {/* Cards Container */}
          <div className="overflow-hidden py-4 max-w-[1020px] mx-auto">
            <div
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${getTranslateX()}px)` }}
            >
              {blogPosts.map((post, index) => (
                <BlogCard key={index} post={post} index={index} />
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center mt-8 gap-4">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-primary-100 hover:bg-primary-200 flex items-center justify-center text-primary-600 hover:text-primary-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={currentSlide === 0}
            >
              <svg
                className="w-5 h-5 rotate-180"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-primary-100 hover:bg-primary-200 flex items-center justify-center text-primary-600 hover:text-primary-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={currentSlide >= maxSlide}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-4 gap-2">
            {Array.from({ length: maxSlide + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  currentSlide === index
                    ? "bg-primary-600 w-6"
                    : "bg-primary-200 hover:bg-primary-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Research Stats */}
        <div
          className={`bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/20 rounded-2xl p-8 md:p-12 text-center transform transition-all duration-1000 delay-600 ${
            hasBeenInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Baseado em Pesquisa Acadêmica
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Nossos estudos e metodologias são fundamentados em rigorosa
                pesquisa científica e análise de dados do mercado financeiro
              </p>
            </div>

            {/* Research Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                  50+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Artigos Analisados
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                  15
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Metodologias Estudadas
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                  100+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Horas de Pesquisa
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                  3
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Áreas de Foco
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA to Full Blog */}
        <div
          className={`text-center mt-12 transform transition-all duration-1000 delay-800 ${
            hasBeenInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        ></div>
      </div>
    </section>
  );
};

export default BlogSection;
