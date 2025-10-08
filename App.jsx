import React, { useState } from "react";
import {
  Menu,
  X,
  ChevronRight,
  Clock,
  Users,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Briefcase,
  Truck,
  Package,
  Star,
  Send,
} from "lucide-react";

const HOPWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const Navigation = () => (
    <nav className="bg-slate-900 text-white fixed w-full top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigateTo("home")}
          >
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-3 py-1 rounded-lg font-bold text-xl">
              HOP
            </div>
            <span className="ml-3 text-sm hidden sm:block">Hire On Point</span>
          </div>

          <div className="hidden md:flex space-x-6">
            <button
              onClick={() => navigateTo("home")}
              className="hover:text-orange-400 transition"
            >
              Hem
            </button>
            <button
              onClick={() => navigateTo("about")}
              className="hover:text-orange-400 transition"
            >
              Om oss
            </button>
            <button
              onClick={() => navigateTo("services")}
              className="hover:text-orange-400 transition"
            >
              Tjänster
            </button>
            <button
              onClick={() => navigateTo("companies")}
              className="hover:text-orange-400 transition"
            >
              För företag
            </button>
            <button
              onClick={() => navigateTo("jobs")}
              className="hover:text-orange-400 transition"
            >
              Lediga jobb
            </button>
            <button
              onClick={() => navigateTo("contact")}
              className="hover:text-orange-400 transition"
            >
              Kontakt
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-slate-800 pb-4">
          <button
            onClick={() => navigateTo("home")}
            className="block w-full text-left px-4 py-2 hover:bg-slate-700"
          >
            Hem
          </button>
          <button
            onClick={() => navigateTo("about")}
            className="block w-full text-left px-4 py-2 hover:bg-slate-700"
          >
            Om oss
          </button>
          <button
            onClick={() => navigateTo("services")}
            className="block w-full text-left px-4 py-2 hover:bg-slate-700"
          >
            Tjänster
          </button>
          <button
            onClick={() => navigateTo("companies")}
            className="block w-full text-left px-4 py-2 hover:bg-slate-700"
          >
            För företag
          </button>
          <button
            onClick={() => navigateTo("jobs")}
            className="block w-full text-left px-4 py-2 hover:bg-slate-700"
          >
            Lediga jobb
          </button>
          <button
            onClick={() => navigateTo("contact")}
            className="block w-full text-left px-4 py-2 hover:bg-slate-700"
          >
            Kontakt
          </button>
        </div>
      )}
    </nav>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-3 py-1 rounded-lg font-bold text-xl inline-block mb-4">
              HOP
            </div>
            <p className="text-gray-400 text-sm">
              Rätt personal, på rätt plats – när du behöver det.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Snabblänkar</h3>
            <div className="space-y-2 text-sm">
              <button
                onClick={() => navigateTo("about")}
                className="block hover:text-orange-400"
              >
                Om oss
              </button>
              <button
                onClick={() => navigateTo("services")}
                className="block hover:text-orange-400"
              >
                Tjänster
              </button>
              <button
                onClick={() => navigateTo("companies")}
                className="block hover:text-orange-400"
              >
                För företag
              </button>
              <button
                onClick={() => navigateTo("jobs")}
                className="block hover:text-orange-400"
              >
                Lediga jobb
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Kontakt</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>Saadimuhumed@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+46 733659654 </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Följ oss</h3>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-400">
                LinkedIn
              </a>
              <a href="#" className="hover:text-orange-400">
                Instagram
              </a>
              <a href="#" className="hover:text-orange-400">
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 HOP - Hire On Point. Alla rättigheter förbehållna.</p>
          <div className="mt-2 space-x-4">
            <button
              onClick={() => navigateTo("privacy")}
              className="hover:text-orange-400"
            >
              Integritetspolicy
            </button>
            <button
              onClick={() => navigateTo("terms")}
              className="hover:text-orange-400"
            >
              Villkor
            </button>
          </div>
        </div>
      </div>
    </footer>
  );

  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 text-white pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Rätt personal, på rätt plats – när du behöver det.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Snabb och flexibel bemanning inom logistik, lager, transport och
              service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigateTo("companies")}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition flex items-center justify-center gap-2"
              >
                Begär offert <ChevronRight size={20} />
              </button>
              <button
                onClick={() => navigateTo("jobs")}
                className="bg-white text-slate-900 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition"
              >
                Bli en del av HOP-teamet
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Våra styrkor */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-xl transition">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                Snabb leverans
              </h3>
              <p className="text-gray-600">
                Personal inom 24 timmar när du behöver det som mest.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-xl transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                Tryggt samarbete
              </h3>
              <p className="text-gray-600">
                Vi tar ansvar för hela processen från början till slut.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-xl transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                Personlig kontakt
              </h3>
              <p className="text-gray-600">
                Du pratar alltid med en ansvarig bemanningspartner.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Branscher */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900">
            Våra tjänsteområden
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                icon: Package,
                title: "Lager",
                desc: "Plock, pack & sortering",
              },
              {
                icon: Truck,
                title: "Logistik",
                desc: "Orderhantering & distribution",
              },
              {
                icon: Truck,
                title: "Transport",
                desc: "Chaufförer & leverans",
              },
              {
                icon: Star,
                title: "Event",
                desc: "Monteringshjälp & servering",
              },
              {
                icon: Briefcase,
                title: "Service",
                desc: "Flexibla serviceuppdrag",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer"
              >
                <item.icon className="text-orange-600 mb-4" size={40} />
                <h3 className="font-bold text-lg mb-2 text-slate-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <button
                  onClick={() => navigateTo("services")}
                  className="text-orange-600 font-semibold text-sm hover:underline"
                >
                  Läs mer →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Star className="text-orange-500 mx-auto mb-6" size={48} />
          <blockquote className="text-xl md:text-2xl italic mb-6">
            "Vi använder HOP när vi behöver extra lagerpersonal under högsäsong.
            De levererar alltid snabbt och pålitligt."
          </blockquote>
          <p className="text-gray-400">– Anders L., Lagerchef, Svensk Cater</p>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-16 px-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Behöver du personal? Kontakta oss idag!
        </h2>
        <button
          onClick={() => navigateTo("contact")}
          className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition"
        >
          Ta kontakt nu
        </button>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Vi förenklar bemanning – med hjärta och precision
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 mb-8">
            HOP grundades med en enkel vision: att förena företag och arbetare
            med rätt kompetens, minska stress och skapa trygga jobb. Vi tror på
            snabba lösningar utan att kompromissa med kvalitet.
          </p>

          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Våra värderingar
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-orange-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                ⚡ Snabbhet
              </h3>
              <p className="text-gray-700">
                När du behöver personal snabbt levererar vi inom 24 timmar. Inga
                långa väntetider.
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                💎 Kvalitet
              </h3>
              <p className="text-gray-700">
                Vi matchar rätt person med rätt uppdrag. Kvalitet före
                kvantitet, alltid.
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                🤝 Ärlighet
              </h3>
              <p className="text-gray-700">
                Transparenta priser, inga dolda kostnader. Vi säger som det är.
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                ❤️ Respekt
              </h3>
              <p className="text-gray-700">
                Vi behandlar varje medarbetare och kund med respekt och värme.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold mb-4">Redo att samarbeta?</h3>
            <p className="mb-6">
              Låt oss hjälpa dig hitta rätt personal för ditt företag.
            </p>
            <button
              onClick={() => navigateTo("contact")}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition"
            >
              Kontakta oss
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ServicesPage = () => (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Våra tjänster</h1>
          <p className="text-xl text-gray-300">
            Flexibel bemanning inom flera branscher
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="space-y-8">
          {[
            {
              title: "Lagerpersonal",
              desc: "Vi tillhandahåller erfaren personal för alla lagerverksamheter. Från plock och pack till truckförare och sorteringsarbete.",
              items: [
                "Plock & pack",
                "Truckförare (A-C kort)",
                "Sortering & kvalitetskontroll",
                "Varumottagning",
              ],
            },
            {
              title: "Transport & Distribution",
              desc: "Chaufförer med rätt behörighet och erfarenhet för att hålla dina leveranser i rörelse.",
              items: [
                "Chaufförer B-körkort",
                "Chaufförer C-körkort",
                "Leveransassistenter",
                "Kurirservice",
              ],
            },
            {
              title: "Logistik & Produktion",
              desc: "Kompetent personal för effektiv orderhantering och produktionsflöde.",
              items: [
                "Orderhantering",
                "Varumottagning",
                "Inventering",
                "Produktionsassistenter",
              ],
            },
            {
              title: "Event & Service",
              desc: "Flexibel personal för events, catering och serviceuppdrag.",
              items: [
                "Monteringshjälp",
                "Servering & catering",
                "Flytt & uppställning",
                "Eventsupport",
              ],
            },
          ].map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                {service.title}
              </h2>
              <p className="text-gray-700 mb-6">{service.desc}</p>
              <ul className="grid md:grid-cols-2 gap-3">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="text-green-500" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => navigateTo("companies")}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition text-lg"
          >
            Begär offert för bemanning
          </button>
        </div>
      </div>
    </div>
  );

  const CompaniesPage = () => {
    const [formData, setFormData] = useState({
      company: "",
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const mailtoLink = `mailto:Saadimuhumed@gmail.com?subject=Offertförfrågan från ${formData.company}&body=Företag: ${formData.company}%0D%0ANamn: ${formData.name}%0D%0AE-post: ${formData.email}%0D%0ATelefon: ${formData.phone}%0D%0A%0D%0AMeddelande:%0D%0A${formData.message}`;
      window.location.href = mailtoLink;
    };

    return (
      <div className="pt-20">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">För företag</h1>
            <p className="text-xl text-gray-300">
              Snabb och flexibel bemanningslösning
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
              Så fungerar det
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">
                  Beskriv ert behov
                </h3>
                <p className="text-gray-600">
                  Fyll i formuläret eller ring oss. Berätta vilken kompetens ni
                  söker och när.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">
                  Vi matchar rätt personal
                </h3>
                <p className="text-gray-600">
                  Vi går igenom vårt nätverk och hittar den bästa kandidaten för
                  uppdraget.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">
                  Ni får hjälp snabbt
                </h3>
                <p className="text-gray-600">
                  Personal på plats inom 24 timmar. Vi sköter administration och
                  lönehantering.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Fördelar med HOP
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Tidsbesparande – fokusera på er kärnverksamhet",
                "Inga dolda kostnader – transparenta priser",
                "Personlig kontaktperson – alltid tillgänglig",
                "Kvalitetssäkrad personal – noggrann matchning",
                "Flexibla lösningar – kort eller långt uppdrag",
                "Vi sköter administration – enkelt för er",
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle
                    className="text-green-500 mt-1 flex-shrink-0"
                    size={20}
                  />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Begär offert
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Företagsnamn *"
                  required
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Ditt namn *"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="E-post *"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <input
                  type="tel"
                  placeholder="Telefon *"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <textarea
                placeholder="Beskriv ert behov (typ av personal, antal, startdatum, etc.) *"
                required
                rows="5"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition"
              >
                Skicka offertförfrågan
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const JobsPage = () => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      experience: "",
      driving: "",
      forklift: "",
      cv: "",
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const mailtoLink = `mailto:Saadimuhumed@gmail.com?subject=Jobbansökan från ${formData.name}&body=Namn: ${formData.name}%0D%0AE-post: ${formData.email}%0D%0ATelefon: ${formData.phone}%0D%0AErfarenhet: ${formData.experience}%0D%0AKörkort: ${formData.driving}%0D%0ATruckkort: ${formData.forklift}`;
      window.location.href = mailtoLink;
    };

    return (
      <div className="pt-20">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Vill du jobba via HOP?
            </h1>
            <p className="text-xl text-gray-300">Bli en del av vårt team</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-700 mb-6">
              Vi söker engagerade personer inom lager, logistik och service. Hos
              oss får du kollektivavtal, rättvisa villkor och utbetalning varje
              månad.
            </p>

            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Vad vi erbjuder:
              </h3>
              <ul className="space-y-2">
                {[
                  "Kollektivavtal och trygga anställningsvillkor",
                  "Månatlig löneutbetalning",
                  "Varierande och flexibla uppdrag",
                  "Möjlighet till kompetensutveckling",
                  "Personlig kontakt med bemanningspartner",
                  "Snabb rekryteringsprocess",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <CheckCircle className="text-green-500" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Skicka din ansökan
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Namn *"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="E-post *"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <input
                  type="tel"
                  placeholder="Telefon *"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <textarea
                placeholder="Berätta om din erfarenhet (lager, logistik, transport, etc.) *"
                required
                rows="4"
                value={formData.experience}
                onChange={(e) =>
                  setFormData({ ...formData, experience: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              ></textarea>

              <div className="grid md:grid-cols-2 gap-4">
                <select
                  value={formData.driving}
                  onChange={(e) =>
                    setFormData({ ...formData, driving: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Har du körkort? *</option>
                  <option value="B">Ja, B-körkort</option>
                  <option value="C">Ja, C-körkort</option>
                  <option value="Nej">Nej</option>
                </select>

                <select
                  value={formData.forklift}
                  onChange={(e) =>
                    setFormData({ ...formData, forklift: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Har du truckkort? *</option>
                  <option value="A">Ja, A-truckkort</option>
                  <option value="B">Ja, B-truckkort</option>
                  <option value="C">Ja, C-truckkort</option>
                  <option value="Nej">Nej</option>
                </select>
              </div>

              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <p className="text-gray-600 mb-2">📎 Bifoga CV (valfritt)</p>
                <p className="text-sm text-gray-500">
                  Skicka ditt CV till Saadimuhumed@gmail.com
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Skicka ansökan
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const ContactPage = () => {
    const [formData, setFormData] = useState({
      name: "",
      company: "",
      email: "",
      phone: "",
      message: "",
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const mailtoLink = `mailto:Saadimuhumed@gmail.com?subject=Kontakt från ${formData.name}&body=Namn: ${formData.name}%0D%0AFöretag: ${formData.company}%0D%0AE-post: ${formData.email}%0D%0ATelefon: ${formData.phone}%0D%0A%0D%0AMeddelande:%0D%0A${formData.message}`;
      window.location.href = mailtoLink;
    };

    return (
      <div className="pt-20">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kontakta oss
            </h1>
            <p className="text-xl text-gray-300">
              Vi ser fram emot att höra från dig
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Hör av dig!
              </h2>
              <p className="text-gray-700 mb-8">
                Har du frågor om våra tjänster eller vill du få en offert? Fyll
                i formuläret så återkommer vi så snart som möjligt.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Mail className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      E-post
                    </h3>
                    <a
                      href="mailto:Saadimuhumed@gmail.com"
                      className="text-gray-700 hover:text-orange-600"
                    >
                      Saadimuhumed@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Phone className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Telefon
                    </h3>
                    <p className="text-gray-700">+46 73 365 96 54</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <MapPin className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Kontor
                    </h3>
                    <p className="text-gray-700">Stockholm, Sverige</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-slate-900 mb-4">
                  Följ oss på sociala medier
                </h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
                  >
                    Instagram
                  </a>
                  <a
                    href="#"
                    className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Skicka meddelande
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Ditt namn *"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />

                <input
                  type="text"
                  placeholder="Företag (valfritt)"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />

                <input
                  type="email"
                  placeholder="E-post *"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />

                <input
                  type="tel"
                  placeholder="Telefon *"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />

                <textarea
                  placeholder="Ditt meddelande *"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Skicka meddelande
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const PrivacyPage = () => (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Integritetspolicy
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            GDPR och dataskydd
          </h2>
          <p className="text-gray-700 mb-6">
            HOP (Hire On Point) respekterar din integritet och är engagerade i
            att skydda dina personuppgifter. Denna policy beskriver hur vi
            samlar in, använder och skyddar din information.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Vilka uppgifter samlar vi in?
          </h3>
          <p className="text-gray-700 mb-4">
            Vi samlar in uppgifter som du frivilligt lämnar till oss via våra
            kontaktformulär, inklusive namn, e-postadress, telefonnummer och
            information om din arbetslivserfarenhet.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Hur använder vi dina uppgifter?
          </h3>
          <p className="text-gray-700 mb-4">
            Vi använder dina uppgifter för att:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-6">
            <li>Besvara dina förfrågningar</li>
            <li>Hantera jobbansökningar</li>
            <li>Matcha kandidater med lämpliga uppdrag</li>
            <li>Förbättra våra tjänster</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Dina rättigheter
          </h3>
          <p className="text-gray-700 mb-4">Du har rätt att:</p>
          <ul className="list-disc pl-6 text-gray-700 mb-6">
            <li>Begära tillgång till dina personuppgifter</li>
            <li>Begära rättelse av felaktiga uppgifter</li>
            <li>Begära radering av dina uppgifter</li>
            <li>Invända mot behandling av dina uppgifter</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Kontakta oss
          </h3>
          <p className="text-gray-700">
            För frågor om vår integritetspolicy, kontakta oss på
            Saadimuhumed@gmail.com
          </p>
        </div>
      </div>
    </div>
  );

  const TermsPage = () => (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Allmänna villkor
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Användning av webbplatsen
          </h2>
          <p className="text-gray-700 mb-6">
            Genom att använda HOP:s webbplats godkänner du dessa villkor. Vi
            förbehåller oss rätten att när som helst ändra dessa villkor.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mb-3">Tjänster</h3>
          <p className="text-gray-700 mb-6">
            HOP tillhandahåller bemannings- och rekryteringstjänster inom
            logistik, lager, transport och service. Alla uppdrag regleras av
            individuella avtal mellan HOP och kunden.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mb-3">Ansvar</h3>
          <p className="text-gray-700 mb-6">
            HOP ansvarar för att leverera kvalificerad personal enligt
            överenskommelse. Vi kan inte hållas ansvariga för förseningar eller
            problem utanför vår kontroll.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Priser och betalning
          </h3>
          <p className="text-gray-700 mb-6">
            Priser anges i individuella offerter. Betalningsvillkor är normalt
            30 dagar från fakturadatum.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mb-3">Kontakt</h3>
          <p className="text-gray-700">
            För frågor om våra villkor, kontakta oss på Saadimuhumed@gmail.com
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {currentPage === "home" && <HomePage />}
      {currentPage === "about" && <AboutPage />}
      {currentPage === "services" && <ServicesPage />}
      {currentPage === "companies" && <CompaniesPage />}
      {currentPage === "jobs" && <JobsPage />}
      {currentPage === "contact" && <ContactPage />}
      {currentPage === "privacy" && <PrivacyPage />}
      {currentPage === "terms" && <TermsPage />}

      <Footer />
    </div>
  );
};

export default HOPWebsite;
