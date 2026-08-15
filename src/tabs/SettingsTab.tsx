"use client";

import { useTheme, type ThemeType, type AccentColorType, type FontType } from "../context/ThemeContext";
import { themeElementsData, accentColorElementsData, fontElementsData  } from "../data/preference";

const SettingsTab = () => {
  const { theme, accentColor, font, setTheme, setAccentColor, setFont } = useTheme();


  return (
    <div className="flex-1 bg-vsc-editor text-on-surface flex overflow-hidden font-sans">

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
        <div className="max-w-3xl">
          <header className="mb-12">
            <h1 className="text-3xl font-bold mb-2 tracking-tight">Appearance</h1>
            <p className="text-on-surface-variant text-sm">Configure your development environment settings.</p>
          </header>

          <div className="space-y-16">
            {/* Theme Section */}
            <section id="Theme">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <i className="codicon codicon-symbol-color text-primary"></i>
                Color Theme
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {themeElementsData.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setTheme(t.id as ThemeType)}
                    className={`group cursor-pointer space-y-3 transition-all ${
                      theme === t.id ? "scale-[1.02]" : "hover:scale-[1.01]"
                    }`}
                  >
                    <div
                      className={`h-24 rounded-lg border-2 flex flex-col overflow-hidden transition-all ${
                        theme === t.id
                          ? "border-primary shadow-lg shadow-primary/10"
                          : "border-outline-variant/20 group-hover:border-outline-variant/40"
                      } ${t.bg}`}
                    >
                      <div className="h-4 w-full bg-black/10 flex items-center px-2 gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500/40"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/40"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500/40"></div>
                      </div>
                      <div className="flex-1 p-3">
                        <div className={`h-1.5 w-2/3 rounded-full mb-2 ${t.id === 'light' ? 'bg-black/10' : 'bg-white/10'}`}></div>
                        <div className={`h-1.5 w-1/2 rounded-full ${t.id === 'light' ? 'bg-black/5' : 'bg-white/5'}`}></div>
                      </div>
                    </div>
                    <p className={`text-xs text-center font-medium ${theme === t.id ? "text-primary" : "text-on-surface-variant"}`}>
                      {t.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Accent Color Section */}
            <section id="Colors">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <i className="codicon codicon-paintcan text-primary"></i>
                Accent Color
              </h3>
              <div className="flex flex-wrap gap-4">
                {accentColorElementsData.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => setAccentColor(c.id as AccentColorType)}
                    className={`w-12 h-12 rounded-full cursor-pointer border-4 transition-all hover:scale-110 flex items-center justify-center ${
                      accentColor === c.id
                        ? "border-on-surface shadow-lg shadow-black/20"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {accentColor === c.id && (
                      <i className="codicon codicon-check text-on-surface text-lg drop-shadow-md"></i>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Typography Section */}
            <section id="Typography">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <i className="codicon codicon-text-size text-primary"></i>
                Typography
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {fontElementsData.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => setFont(f.id as FontType)}
                    className={`p-5 rounded-lg border-2 cursor-pointer transition-all flex flex-col gap-3 group ${
                      font === f.id
                        ? "border-primary bg-primary/5"
                        : "border-outline-variant/20 hover:border-outline-variant/40 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <p className={`text-xs font-bold uppercase tracking-widest ${font === f.id ? "text-primary" : "text-vsc-text-dim"}`}>
                        {f.type}
                      </p>
                      {font === f.id && <i className="codicon codicon-check text-primary"></i>}
                    </div>
                    <p style={{ fontFamily: f.font }} className="text-xl">
                      Aa Bb Cc
                    </p>
                    <p className="text-xs text-on-surface-variant group-hover:text-on-surface transition-colors">
                      {f.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsTab;
