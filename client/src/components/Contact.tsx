import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name ist erforderlich";
    }

    if (!formData.email.trim()) {
      newErrors.email = "E-Mail ist erforderlich";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Nachricht ist erforderlich";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Nachricht erfolgreich gesendet!");
        setFormData({ name: "", email: "", message: "" });
        setErrors({});
      } else {
        alert("Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section id="kontakt" className="py-16 md:py-24 px-6 bg-gradient-to-br from-amber-100 to-yellow-200">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Ich freue mich auf dich!
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Lass uns gemeinsam deinen KI-Assistenten entwickeln. Kostenloses
            Erstgespräch, faire Preise, keine Abo-Falle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <div className="bg-white bg-opacity-70 p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-heading font-bold text-gray-800 mb-6">
              Lass uns direkt sprechen
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-700 font-medium mb-2">E-Mail:</p>
                <a
                  href="mailto:zoehagenkiconsulting@pm.me"
                  className="text-primary hover:text-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  zoehagenkiconsulting@pm.me
                </a>
              </div>
              <div>
                <p className="text-gray-700 font-medium mb-2">Telefon:</p>
                <a
                  href="tel:+4916098627730"
                  className="text-primary hover:text-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  +49 160 98627730
                </a>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-300">
              <h4 className="text-lg font-heading font-bold text-gray-800 mb-4">Wichtige Hinweise</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>
                  <span className="font-bold">Datenschutz:</span> Deine Daten werden vertraulich behandelt.
                  <a href="/datenschutz" className="text-primary hover:underline ml-1">Mehr Infos</a>
                </li>
                <li>
                  <span className="font-bold">DSGVO-Konformität:</span> Wir halten uns strikt an die Datenschutzgrundverordnung.
                  <a href="/datenschutz" className="text-primary hover:underline ml-1">Mehr Infos</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white bg-opacity-70 p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-6">
                <label 
                  htmlFor="name" 
                  className="block text-gray-700 font-medium mb-2"
                >
                  Dein Name <span className="text-red-500" aria-label="Pflichtfeld">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Dein Name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="text-red-500 text-sm mt-1" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label 
                  htmlFor="email" 
                  className="block text-gray-700 font-medium mb-2"
                >
                  Deine E-Mail <span className="text-red-500" aria-label="Pflichtfeld">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="deine.email@beispiel.de"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-red-500 text-sm mt-1" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label 
                  htmlFor="message" 
                  className="block text-gray-700 font-medium mb-2"
                >
                  Deine Nachricht <span className="text-red-500" aria-label="Pflichtfeld">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                    errors.message ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Erzähl uns von deinem Projekt..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="text-red-500 text-sm mt-1" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 px-8 rounded-full font-heading font-bold shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                {isSubmitting ? "Wird gesendet..." : "Nachricht senden"}
              </button>

              <p className="text-sm text-gray-500 mt-4">
                <span className="text-red-500">*</span> Pflichtfelder
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}