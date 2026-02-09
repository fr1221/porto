"use client";

import { useState, useEffect } from "react";
import { 
  Save, 
  RefreshCcw, 
  Home, 
  Loader2, 
  User, 
  History, 
  BookOpen, 
  Layers, 
  Plus, 
  Trash2, 
  ChevronRight,
  ExternalLink,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Camera
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // Ganti password ini sesuai keinginan
    if (passwordInput === "admin1234") {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
      setTimeout(() => setLoginError(false), 2000);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/portfolio");
      const json = await res.json();
      setData(json);
    } catch (err) {
      setMessage({ type: "error", text: "Gagal mengambil data." });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setMessage({ type: "success", text: "Dashboard berhasil diperbarui!" });
        setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      } else {
        throw new Error();
      }
    } catch (err) {
      setMessage({ type: "error", text: "Gagal menyimpan perubahan." });
    } finally {
      setSaving(false);
    }
  };

  const updateProfile = (key, value) => {
    setData({ ...data, profile: { ...data.profile, [key]: value } });
  };

  const updateSocial = (index, value) => {
    const newSocials = [...data.profile.socials];
    newSocials[index].url = value;
    setData({ ...data, profile: { ...data.profile, socials: newSocials } });
  };

  const updateAbout = (index, value) => {
    const newBio = [...data.about.bio];
    newBio[index] = value;
    setData({ ...data, about: { bio: newBio } });
  };

  const addAboutPara = () => {
    setData({ ...data, about: { bio: [...data.about.bio, ""] } });
  };

  const removeAboutPara = (index) => {
    const newBio = data.about.bio.filter((_, i) => i !== index);
    setData({ ...data, about: { bio: newBio } });
  };

  const addItem = (section) => {
    const templates = {
      experiences: { period: "2024", role: "Role Name", company: "Company Name", description: "", tech: [], link: "#" },
      research: { year: "2024", title: "New Research Title", publisher: "Publisher", description: "", link: "#" },
      projects: { name: "New Project", description: "", tech: [], link: "#", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" },
      creative: { title: "New Creation", category: "Photography", description: "" }
    };
    setData({ ...data, [section]: [templates[section], ...data[section]] });
  };

  const removeItem = (section, index) => {
    const newList = data[section].filter((_, i) => i !== index);
    setData({ ...data, [section]: newList });
  };

  const updateItem = (section, index, key, value) => {
    const newList = [...data[section]];
    newList[index][key] = value;
    setData({ ...data, [section]: newList });
  };

  const updateItemArray = (section, index, key, value) => {
    const newList = [...data[section]];
    newList[index][key] = value.split(",").map(item => item.trim());
    setData({ ...data, [section]: newList });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] flex flex-col items-center justify-center p-6 text-white font-sans">
        <Loader2 className="animate-spin text-accent mb-4" size={48} />
        <p className="text-xl font-medium tracking-wide">Initializing Dashboard...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center p-6 font-sans">
        <div className="w-full max-w-[280px] animate-in fade-in zoom-in-95 duration-700">
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-4 text-center">
              <h1 className="text-xs font-bold tracking-[0.3em] text-slate-500 uppercase">Gateway</h1>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className={`w-full bg-transparent border-b ${loginError ? 'border-rose-500 animate-shake' : 'border-slate-800'} py-3 text-center outline-none focus:border-accent transition-all text-lg tracking-widest`}
                placeholder="••••••••"
                autoFocus
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-3 text-[10px] font-bold tracking-[0.2em] text-slate-400 hover:text-accent uppercase transition-all"
            >
              Enter System
            </button>
          </form>

          <Link href="/" className="mt-20 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-700 hover:text-slate-500 tracking-[0.1em] uppercase transition-colors">
            Exit
          </Link>
        </div>
      </div>
    );
  }

  const socialIcons = { github: Github, linkedin: Linkedin, instagram: Instagram, twitter: Twitter };

  return (
    <div className="min-h-screen bg-[#030712] text-foreground font-sans flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/5 bg-[#030712] hidden md:flex flex-col">
        <div className="p-10">
          <h2 className="text-sm font-bold tracking-[0.3em] text-slate-500 uppercase flex items-center gap-3">
            <div className="w-2 h-2 rounded-full" />
            MyHub
          </h2>
        </div>

        
        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: "profile", label: "Profile", icon: User },
            { id: "about", label: "About", icon: BookOpen },
            { id: "experiences", label: "Experiences", icon: History },
            { id: "research", label: "Research", icon: BookOpen },
            { id: "creative", label: "Creative", icon: Camera },
            { id: "projects", label: "Projects", icon: Layers }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-lg text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ${
                activeTab === tab.id 
                  ? "text-accent bg-accent/5" 
                  : "text-slate-600 hover:text-slate-400 hover:translate-x-1"
              }`}
            >
              <tab.icon size={14} className={activeTab === tab.id ? "opacity-100" : "opacity-40"} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-slate-800/60">
          <Link href="/" className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-accent transition-colors">
            <Home size={16} /> VIEW PORTFOLIO
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#030712]">
        <header className="sticky top-0 z-40 bg-[#030712]/60 backdrop-blur-md border-b border-white/5 px-10 py-8 flex justify-between items-center">
          <div className="md:hidden">
            <h2 className="text-xs font-bold tracking-widest text-accent uppercase">MyHub</h2>
          </div>
          <div className="hidden md:block">
            <h1 className="text-xs font-bold tracking-[0.4em] text-slate-500 uppercase">System / {activeTab}</h1>
          </div>

          <div className="flex gap-6">
            <button 
              onClick={fetchData}
              className="text-slate-600 hover:text-accent transition-colors"
              title="Sync Data"
            >
              <RefreshCcw size={16} />
            </button>
            <button 
              onClick={handleSave}
              disabled={saving}
              className="px-8 py-3 rounded-full bg-accent text-[10px] text-slate-900 font-black tracking-[0.2em] uppercase hover:bg-accent-hover active:scale-95 transition-all shadow-[0_0_20px_rgba(45,212,191,0.2)] disabled:opacity-50"
            >
              {saving ? <Loader2 className="animate-spin" size={14} /> : "Update Data"}
            </button>
          </div>
        </header>

        <div className="p-8 max-w-5xl mx-auto">
          {message.text && (
            <div className={`mb-8 p-4 rounded-xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
              message.type === "success" 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                : "bg-rose-500/10 border-rose-500/30 text-rose-400"
            }`}>
              <div className={`w-2 h-2 rounded-full ${message.type === "success" ? "bg-emerald-500" : "bg-rose-500"} animate-pulse`} />
              <span className="text-sm font-medium">{message.text}</span>
            </div>
          )}

          {/* Dynamic Tabs Content */}
          <div className="space-y-8">
            {activeTab === "profile" && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <section className="p-10 rounded-3xl bg-white/[0.02] border border-white/5 space-y-10">
                  <h3 className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase">Identity Configuration</h3>
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Legal Name</label>
                      <input 
                        type="text" 
                        value={data.profile.name} 
                        onChange={(e) => updateProfile("name", e.target.value)}
                        className="w-full bg-transparent border-b border-white/5 py-2 focus:border-accent outline-none font-medium text-lg transition-all" 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Professional Rank</label>
                      <input 
                        type="text" 
                        value={data.profile.title} 
                        onChange={(e) => updateProfile("title", e.target.value)}
                        className="w-full bg-transparent border-b border-white/5 py-2 focus:border-accent outline-none font-medium text-lg text-accent transition-all" 
                      />
                    </div>
                  </div>
                </section>

                <section className="p-10 rounded-3xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase mb-10">Network Links</h3>
                  <div className="grid gap-6">
                    {data.profile.socials.map((social, i) => {
                      const Icon = socialIcons[social.platform] || Layers;
                      return (
                        <div key={i} className="flex items-center gap-6 group">
                          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-accent group-hover:bg-accent/5 transition-all duration-500">
                            <Icon size={16} />
                          </div>
                          <div className="flex-1">
                            <label className="text-[8px] font-black text-slate-700 uppercase tracking-tighter mb-1 block">{social.platform}</label>
                            <input 
                              type="text" 
                              value={social.url} 
                              onChange={(e) => updateSocial(i, e.target.value)}
                              className="w-full bg-transparent border-b border-white/5 py-1 text-sm outline-none focus:border-accent transition-colors" 
                              placeholder="Source URL"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {activeTab === "about" && (
              <section className="p-10 rounded-3xl bg-white/[0.02] border border-white/5 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase">Bio Narrative</h3>
                  <button onClick={addAboutPara} className="text-[10px] font-bold text-accent uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
                    <Plus size={14} /> Add Fragment
                  </button>
                </div>
                <div className="space-y-10">
                  {data.about.bio.map((para, i) => (
                    <div key={i} className="relative group">
                      <div className="flex justify-between items-center mb-4">
                        <label className="text-[8px] font-black text-slate-700 uppercase tracking-widest">Block {i + 1}</label>
                        <button 
                          onClick={() => removeAboutPara(i)}
                          className="text-slate-700 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <textarea 
                        value={para} 
                        onChange={(e) => updateAbout(i, e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 p-6 rounded-2xl focus:border-accent/30 outline-none text-sm leading-relaxed h-40 resize-none transition-all" 
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(activeTab === "experiences" || activeTab === "research" || activeTab === "projects" || activeTab === "creative") && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase">{activeTab} management</h3>
                  <button onClick={() => addItem(activeTab)} className="text-[10px] font-bold text-accent uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
                    <Plus size={14} /> Add {activeTab === 'experiences' ? 'Record' : 'Entry'}
                  </button>
                </div>
                
                <div className="grid gap-8">
                  {data[activeTab].map((item, i) => (
                    <div key={i} className="p-10 rounded-3xl bg-white/[0.02] border border-white/5 relative group transition-all hover:bg-white/[0.04]">
                      <div className="flex justify-between items-center mb-8 pb-8 border-b border-white/5">
                        <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest">Entry #{data[activeTab].length - i}</span>
                        <button 
                          onClick={() => removeItem(activeTab, i)}
                          className="text-slate-700 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="grid md:grid-cols-2 gap-10">
                        {Object.keys(item).map((key) => (
                          <div key={key} className={key === "description" ? "md:col-span-2" : ""}>
                            <label className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-3 block">{key}</label>
                            {key === "description" ? (
                              <textarea 
                                value={item[key]} 
                                onChange={(e) => updateItem(activeTab, i, key, e.target.value)}
                                className="w-full bg-white/[0.03] border border-white/5 p-5 rounded-2xl focus:border-accent/30 outline-none text-sm h-32 resize-none transition-all leading-relaxed"
                              />
                            ) : key === "tech" ? (
                              <div className="relative">
                                <input 
                                  type="text" 
                                  value={item[key].join(", ")} 
                                  onChange={(e) => updateItemArray(activeTab, i, key, e.target.value)}
                                  className="w-full bg-transparent border-b border-white/5 py-1 text-sm text-accent outline-none focus:border-accent transition-all"
                                  placeholder="Keyword, Keyword, ..."
                                />
                              </div>
                            ) : (
                              <input 
                                type="text" 
                                value={item[key]} 
                                onChange={(e) => updateItem(activeTab, i, key, e.target.value)}
                                className={`w-full bg-transparent border-b border-white/5 py-1 text-sm outline-none focus:border-accent transition-all ${key === 'title' || key === 'name' ? 'font-bold text-base' : ''}`}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
