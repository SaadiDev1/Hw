import React, { useState } from "react";
import {
  Menu,
  X,
  ChevronRight,
  Clock,
  Users,
  Phone,
  Mail,
  CheckCircle,
  Briefcase,
  Truck,
  Package,
  Star,
  DollarSign,
  FileText,
  BarChart3,
  UserPlus,
  Settings,
  Plus,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

const HOPSystem = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");

  const [systemData, setSystemData] = useState({
    konsulter: {},
    kunder: {},
    uppdrag: {},
    arbetstider: {},
  });

  const standardSatser = {
    arbetgivaravgift_procent: 31.42,
    semesterersattning_procent: 12.0,
    pension_procent: 4.5,
    administration_procent: 8.0,
  };

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleAdminLogin = () => {
    if (adminPassword === "HOP2025") {
      setIsAdminMode(true);
      navigateTo("admin-dashboard");
    } else {
      alert("Fel lösenord!");
    }
  };

  const Navigation = () => (
    <nav className="bg-slate-900 text-white fixed w-full top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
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
              onClick={() => navigateTo("contact")}
              className="hover:text-orange-400 transition"
            >
              Kontakt
            </button>
            {isAdminMode ? (
              <button
                onClick={() => navigateTo("admin-dashboard")}
                className="bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 transition"
              >
                Admin
              </button>
            ) : (
              <button
                onClick={() => navigateTo("admin-login")}
                className="text-gray-400 hover:text-orange-400 transition text-sm"
              >
                Admin
              </button>
            )}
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
            onClick={() => navigateTo("contact")}
            className="block w-full text-left px-4 py-2 hover:bg-slate-700"
          >
            Kontakt
          </button>
          <button
            onClick={() =>
              navigateTo(isAdminMode ? "admin-dashboard" : "admin-login")
            }
            className="block w-full text-left px-4 py-2 hover:bg-slate-700 border-t border-slate-600"
          >
            {isAdminMode ? "Admin Dashboard" : "Admin Login"}
          </button>
        </div>
      )}
    </nav>
  );

  const AdminLoginPage = () => (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Login</h1>
            <p className="text-gray-600 mt-2">
              Logga in för att hantera systemet
            </p>
          </div>
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Lösenord"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAdminLogin()}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            <button
              onClick={handleAdminLogin}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition"
            >
              Logga in
            </button>
            <p className="text-sm text-gray-500 text-center">
              Demo lösenord: HOP2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const AdminDashboard = () => {
    const totalKonsulter = Object.keys(systemData.konsulter).length;
    const totalKunder = Object.keys(systemData.kunder).length;
    const totalUppdrag = Object.keys(systemData.uppdrag).length;
    const aktiva_uppdrag = Object.values(systemData.uppdrag).filter(
      (u) => u.status === "Aktivt"
    ).length;
    const totalOmsattning = Object.values(systemData.arbetstider).reduce(
      (sum, at) => sum + (at.forsaljning?.total_forsaljning || 0),
      0
    );

    return (
      <div className="pt-20 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">
              Översikt och hantering av HOP-systemet
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Users className="text-blue-600" size={24} />
                </div>
                <span className="text-3xl font-bold text-slate-900">
                  {totalKonsulter}
                </span>
              </div>
              <h3 className="text-gray-600 font-medium">Konsulter</h3>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Briefcase className="text-green-600" size={24} />
                </div>
                <span className="text-3xl font-bold text-slate-900">
                  {totalKunder}
                </span>
              </div>
              <h3 className="text-gray-600 font-medium">Kunder</h3>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <FileText className="text-orange-600" size={24} />
                </div>
                <span className="text-3xl font-bold text-slate-900">
                  {aktiva_uppdrag}/{totalUppdrag}
                </span>
              </div>
              <h3 className="text-gray-600 font-medium">Aktiva Uppdrag</h3>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <DollarSign className="text-purple-600" size={24} />
                </div>
                <span className="text-3xl font-bold text-slate-900">
                  {Math.round(totalOmsattning / 1000)}k
                </span>
              </div>
              <h3 className="text-gray-600 font-medium">Total Omsättning</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <button
              onClick={() => navigateTo("admin-konsulter")}
              className="bg-white hover:bg-gray-50 rounded-xl shadow-md p-6 text-left transition group"
            >
              <UserPlus
                className="text-blue-600 mb-3 group-hover:scale-110 transition"
                size={32}
              />
              <h3 className="font-bold text-slate-900 mb-1">
                Hantera Konsulter
              </h3>
              <p className="text-sm text-gray-600">
                Registrera och hantera personal
              </p>
            </button>

            <button
              onClick={() => navigateTo("admin-kunder")}
              className="bg-white hover:bg-gray-50 rounded-xl shadow-md p-6 text-left transition group"
            >
              <Briefcase
                className="text-green-600 mb-3 group-hover:scale-110 transition"
                size={32}
              />
              <h3 className="font-bold text-slate-900 mb-1">Hantera Kunder</h3>
              <p className="text-sm text-gray-600">
                Lägg till och hantera kundföretag
              </p>
            </button>

            <button
              onClick={() => navigateTo("admin-uppdrag")}
              className="bg-white hover:bg-gray-50 rounded-xl shadow-md p-6 text-left transition group"
            >
              <FileText
                className="text-orange-600 mb-3 group-hover:scale-110 transition"
                size={32}
              />
              <h3 className="font-bold text-slate-900 mb-1">Uppdrag</h3>
              <p className="text-sm text-gray-600">
                Skapa och tilldela uppdrag
              </p>
            </button>

            <button
              onClick={() => navigateTo("admin-arbetstid")}
              className="bg-white hover:bg-gray-50 rounded-xl shadow-md p-6 text-left transition group"
            >
              <Clock
                className="text-purple-600 mb-3 group-hover:scale-110 transition"
                size={32}
              />
              <h3 className="font-bold text-slate-900 mb-1">Arbetstid</h3>
              <p className="text-sm text-gray-600">Registrera arbetstimmar</p>
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Senaste aktiviteter
            </h2>
            <div className="space-y-4">
              {Object.keys(systemData.arbetstider).length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  Inga aktiviteter ännu
                </p>
              ) : (
                Object.values(systemData.arbetstider)
                  .slice(0, 5)
                  .map((at, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-orange-100 p-2 rounded-lg">
                          <Clock className="text-orange-600" size={20} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">
                            {at.konsult_namn} - {at.uppdrag_namn}
                          </p>
                          <p className="text-sm text-gray-600">
                            {at.datum} • {at.arbetstimmar}h •{" "}
                            {at.forsaljning?.total_forsaljning.toFixed(0)} kr
                          </p>
                        </div>
                      </div>
                      <CheckCircle className="text-green-500" size={20} />
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AdminKonsulter = () => {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
      namn: "",
      kompetens: "Lagerarbetare",
      erfarenhet: "Medior",
      baslon_per_timme: "",
      legitimation: false,
      korkort: false,
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const id = generateId();
      setSystemData((prev) => ({
        ...prev,
        konsulter: {
          ...prev.konsulter,
          [id]: {
            ...formData,
            id,
            aktiv: true,
            total_timmar: 0,
            registrerad: new Date().toISOString(),
          },
        },
      }));
      setShowForm(false);
      setFormData({
        namn: "",
        kompetens: "Lagerarbetare",
        erfarenhet: "Medior",
        baslon_per_timme: "",
        legitimation: false,
        korkort: false,
      });
      alert("✅ Konsult registrerad!");
    };

    return (
      <div className="pt-20 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigateTo("admin-dashboard")}
              className="p-2 hover:bg-gray-200 rounded-lg"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-4xl font-bold text-slate-900">Konsulter</h1>
              <p className="text-gray-600">Hantera din personal</p>
            </div>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="mb-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2"
          >
            <Plus size={20} />
            Registrera ny konsult
          </button>

          {showForm && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Ny konsult
              </h2>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Namn *"
                    required
                    value={formData.namn}
                    onChange={(e) =>
                      setFormData({ ...formData, namn: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                  <select
                    value={formData.kompetens}
                    onChange={(e) =>
                      setFormData({ ...formData, kompetens: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  >
                    <option>Lagerarbetare</option>
                    <option>Truckförare</option>
                    <option>Chaufför</option>
                    <option>Produktionsarbetare</option>
                    <option>Plock/Pack</option>
                  </select>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <select
                    value={formData.erfarenhet}
                    onChange={(e) =>
                      setFormData({ ...formData, erfarenhet: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  >
                    <option>Junior</option>
                    <option>Medior</option>
                    <option>Senior</option>
                    <option>Expert</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Timlön (kr) *"
                    required
                    value={formData.baslon_per_timme}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        baslon_per_timme: parseFloat(e.target.value),
                      })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.korkort}
                      onChange={(e) =>
                        setFormData({ ...formData, korkort: e.target.checked })
                      }
                      className="w-5 h-5"
                    />
                    <span>Körkort</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.legitimation}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          legitimation: e.target.checked,
                        })
                      }
                      className="w-5 h-5"
                    />
                    <span>Truckkort</span>
                  </label>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={handleSubmit}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition"
                  >
                    Spara konsult
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition"
                  >
                    Avbryt
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold text-slate-900">
                Registrerade konsulter (
                {Object.keys(systemData.konsulter).length})
              </h2>
            </div>
            {Object.keys(systemData.konsulter).length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <Users className="mx-auto mb-4 text-gray-400" size={48} />
                <p>Inga konsulter registrerade ännu</p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Namn
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Kompetens
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Erfarenhet
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Timlön
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {Object.entries(systemData.konsulter).map(([id, k]) => (
                    <tr key={id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">{k.namn}</td>
                      <td className="px-6 py-4">{k.kompetens}</td>
                      <td className="px-6 py-4">{k.erfarenhet}</td>
                      <td className="px-6 py-4">{k.baslon_per_timme} kr/h</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          Aktiv
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  };

  const AdminKunder = () => {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
      foretag: "",
      kontaktperson: "",
      epost: "",
      telefon: "",
      verksamhetstyp: "Lager",
      paslag_procent: 30,
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const id = generateId();
      setSystemData((prev) => ({
        ...prev,
        kunder: {
          ...prev.kunder,
          [id]: {
            ...formData,
            id,
            aktiv: true,
            uppdrag: [],
            registrerad: new Date().toISOString(),
          },
        },
      }));
      setShowForm(false);
      setFormData({
        foretag: "",
        kontaktperson: "",
        epost: "",
        telefon: "",
        verksamhetstyp: "Lager",
        paslag_procent: 30,
      });
      alert("✅ Kund registrerad!");
    };

    return (
      <div className="pt-20 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigateTo("admin-dashboard")}
              className="p-2 hover:bg-gray-200 rounded-lg"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-4xl font-bold">Kunder</h1>
              <p className="text-gray-600">Hantera kundföretag</p>
            </div>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="mb-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2"
          >
            <Plus size={20} />
            Registrera ny kund
          </button>

          {showForm && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6">Ny kund</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Företagsnamn *"
                  required
                  value={formData.foretag}
                  onChange={(e) =>
                    setFormData({ ...formData, foretag: e.target.value })
                  }
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Kontaktperson *"
                    required
                    value={formData.kontaktperson}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        kontaktperson: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="email"
                    placeholder="E-post *"
                    required
                    value={formData.epost}
                    onChange={(e) =>
                      setFormData({ ...formData, epost: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Telefon *"
                    required
                    value={formData.telefon}
                    onChange={(e) =>
                      setFormData({ ...formData, telefon: e.target.value })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                  <select
                    value={formData.verksamhetstyp}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        verksamhetstyp: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  >
                    <option>Lager</option>
                    <option>Logistik</option>
                    <option>Transport</option>
                    <option>Event</option>
                    <option>Produktion</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Påslag % (standard 30%)
                  </label>
                  <input
                    type="number"
                    value={formData.paslag_procent}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        paslag_procent: parseFloat(e.target.value),
                      })
                    }
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={handleSubmit}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition"
                  >
                    Spara kund
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition"
                  >
                    Avbryt
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold">
                Registrerade kunder ({Object.keys(systemData.kunder).length})
              </h2>
            </div>
            {Object.keys(systemData.kunder).length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <Briefcase className="mx-auto mb-4 text-gray-400" size={48} />
                <p>Inga kunder registrerade ännu</p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Företag
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Kontaktperson
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Typ
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Påslag
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {Object.entries(systemData.kunder).map(([id, k]) => (
                    <tr key={id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">{k.foretag}</td>
                      <td className="px-6 py-4">{k.kontaktperson}</td>
                      <td className="px-6 py-4">{k.verksamhetstyp}</td>
                      <td className="px-6 py-4">{k.paslag_procent}%</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          Aktiv
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  };

  const HomePage = () => (
    <div>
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
                onClick={() => navigateTo("contact")}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition flex items-center justify-center gap-2"
              >
                Begär offert <ChevronRight size={20} />
              </button>
              <button
                onClick={() => navigateTo("contact")}
                className="bg-white text-slate-900 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition"
              >
                Bli en del av HOP-teamet
              </button>
            </div>
          </div>
        </div>
      </div>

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
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Star className="text-orange-500 mx-auto mb-6" size={48} />
          <blockquote className="text-xl md:text-2xl italic mb-6">
            "Vi använder HOP när vi behöver extra lagerpersonal under högsäsong.
            De levererar alltid snabbt och pålitligt."
          </blockquote>
          <p className="text-gray-400">
            – Anders L., Lagerchef, Svensk Logistik AB
          </p>
        </div>
      </div>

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

  const ContactPage = () => (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-6">Kontakta oss</h1>
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-4">
              <Mail className="text-orange-600" size={32} />
              <div className="text-left">
                <p className="font-semibold text-slate-900">E-post</p>
                <a
                  href="mailto:Saadimuhumed@gmail.com"
                  className="text-orange-600 hover:underline"
                >
                  Saadimuhumed@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Phone className="text-orange-600" size={32} />
              <div className="text-left">
                <p className="font-semibold text-slate-900">Telefon</p>
                <p className="text-gray-600">+46 733659654</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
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
                onClick={() => navigateTo("contact")}
                className="block hover:text-orange-400"
              >
                Kontakt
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
                <span>+46 733659654</span>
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
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 HOP - Hire On Point. Alla rättigheter förbehållna.</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {currentPage === "home" && <HomePage />}
      {currentPage === "admin-login" && <AdminLoginPage />}
      {currentPage === "admin-dashboard" && <AdminDashboard />}
      {currentPage === "admin-konsulter" && <AdminKonsulter />}
      {currentPage === "admin-kunder" && <AdminKunder />}
      {currentPage === "contact" && <ContactPage />}
      {currentPage === "about" && (
        <div className="pt-20 min-h-screen bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-slate-900 mb-6">Om HOP</h1>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <p className="text-gray-700 mb-4">
                HOP (Hire On Point) är ett modernt bemanningsföretag
                specialiserat på logistik, lager och transport. Vi erbjuder
                snabb och flexibel bemanning när företag behöver det som mest.
              </p>
              <p className="text-gray-700">
                Med vår professionella approach och erfarna personal ser vi till
                att rätt person är på rätt plats vid rätt tidpunkt.
              </p>
            </div>
          </div>
        </div>
      )}
      {currentPage === "services" && (
        <div className="pt-20 min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-slate-900 mb-12 text-center">
              Våra tjänster
            </h1>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <Package className="text-orange-600 mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-4">Lagerpersonal</h3>
                <p className="text-gray-600">
                  Vi tillhandahåller kvalificerad lagerpersonal för plock, pack,
                  sortering och lagerhantering.
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <Truck className="text-orange-600 mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-4">
                  Transport & Logistik
                </h3>
                <p className="text-gray-600">
                  Chaufförer och logistikpersonal för effektiv distribution och
                  transport.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default HOPSystem;
