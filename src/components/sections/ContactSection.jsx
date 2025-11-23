import React, { useState } from "react";
import { Button, Card, Toast } from "../ui";
import { useInView } from "../../hooks";
import { Mail, MessageCircle, Phone, Calendar } from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const { elementRef, hasBeenInView } = useInView();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    type: "success",
    title: "",
    message: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const showToast = (type, title, message) => {
    setToast({ show: true, type, title, message });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, show: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validação básica
    if (!formData.name || !formData.email || !formData.message) {
      showToast(
        "error",
        "Campos obrigatórios",
        "Por favor, preencha o nome, email e mensagem para continuar."
      );
      setIsLoading(false);
      return;
    }

    try {
      // Configurações do EmailJS
      const result = await emailjs.send(
        "service_8xaatrm", // Service ID
        "template_pbe6b67", // Template ID
        {
          to_name: "Echo Consultoria",
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          reply_to: formData.email,
          sender_name: "Site Echo Consultoria",
        },
        "BGgG9LYxN7sjnFUFR" // Public Key
      );

      console.log("Email enviado com sucesso:", result.text);

      // Mostrar toast de sucesso
      showToast(
        "success",
        "Mensagem enviada!",
        "Sua solicitação foi enviada com sucesso. Entraremos em contato em até 2 horas úteis."
      );

      // Limpar formulário
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Erro ao enviar email:", error);

      // Mostrar toast de erro
      showToast(
        "error",
        "Erro no envio",
        "Não foi possível enviar sua mensagem. Tente novamente ou entre em contato pelo WhatsApp."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "E-mail",
      description: "Resposta em até 2 horas",
      contact: "suporteechoconsultoria@gmail.com",
      action: "mailto:suporteechoconsultoria@gmail.com",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Atendimento imediato",
      contact: "(75) 98141-3732",
      action: "https://wa.me/5575981413732",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Phone,
      title: "Telefone",
      description: "Seg a Sex, 8h às 18h",
      contact: "(75) 98141-3732",
      action: "tel:+5575981413732",
      color: "from-primary-500 to-primary-600",
    },
    {
      icon: Calendar,
      title: "Agendar Call",
      description: "Consultoria gratuita de 30min",
      contact: "Agendar Agora",
      action: "https://calendly.com/suporteechoconsultoria/new-meeting",
      color: "from-accent to-emerald-600",
    },
  ];

  const services = [
    "Consultoria Financeira",
    "Planejamento Estratégico",
    "Gestão de Riscos",
    "Mentoria Financeira",
    "Análise de Investimentos",
    "Outro",
  ];

  const ContactMethodCard = ({ method, index }) => {
    const delay = index * 150;

    return (
      <Card
        variant="default"
        className="p-6 text-center group cursor-pointer h-full flex flex-col justify-between"
        animate={true}
        delay={delay}
        onClick={() => {
          if (
            method.action.startsWith("http") ||
            method.action.startsWith("mailto") ||
            method.action.startsWith("tel")
          ) {
            window.open(method.action, "_blank");
          }
        }}
      >
        <div className="flex flex-col items-center flex-1">
          <div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} p-4 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg flex items-center justify-center`}
          >
            <method.icon className="w-8 h-8 text-white" />
          </div>

          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
            {method.title}
          </h3>

          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 flex-1 flex items-center">
            {method.description}
          </p>
        </div>

        <p className="text-xs sm:text-sm font-medium text-primary-600 mt-auto break-words text-center px-1">
          {method.contact}
        </p>
      </Card>
    );
  };

  return (
    <section
      id="contact"
      ref={elementRef}
      className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-dark-900 dark:to-dark-950 relative overflow-hidden"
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
              Pronto para transformar suas{" "}
              <span className="gradient-text">finanças?</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Entre em contato conosco e descubra como podemos impulsionar o
              crescimento financeiro da sua empresa
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Methods */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              hasBeenInView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Múltiplas Formas de Contato
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Escolha a forma mais conveniente para você. Estamos sempre
                prontos para ajudar no crescimento do seu negócio.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {contactMethods.map((method, index) => (
                <ContactMethodCard key={index} method={method} index={index} />
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transform transition-all duration-1000 delay-500 ${
              hasBeenInView
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            <Card variant="elevated" className="p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Solicite uma Consultoria
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Preencha o formulário e entraremos em contato em até 2 horas
                  úteis
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-dark-700 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-dark-700 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-dark-700 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="Nome da empresa"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-dark-700 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Serviço de Interesse
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-dark-700 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-dark-700"
                  >
                    <option value="">Selecione um serviço</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-dark-700 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="Conte-nos mais sobre suas necessidades..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full shadow-lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    "Enviar Solicitação"
                  )}
                </Button>
              </form>

              <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-4">
                Seus dados estão protegidos. Não enviamos spam.
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-100/10 rounded-full blur-3xl" />
      </div>

      {/* Toast Notification */}
      <Toast
        type={toast.type}
        title={toast.title}
        message={toast.message}
        isVisible={toast.show}
        onClose={hideToast}
        duration={6000}
      />
    </section>
  );
};

export default ContactSection;
