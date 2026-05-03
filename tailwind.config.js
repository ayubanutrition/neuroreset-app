/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "nr-bg": "#08080B",
        "nr-surface-1": "#111119",
        "nr-surface-2": "#161620",
        "nr-surface-3": "#1C1C2A",
        "nr-border": "#1C1C2A",
        "nr-border-2": "#252538",
        "nr-blue": "#4F8EF7",
        "nr-gold": "#C9A452",
        "nr-amber": "#F59E0B",
        "nr-red": "#F07070",
        "nr-green": "#2DD8A3",
        "nr-text": "#EAEAF6",
        "nr-muted": "#A8A8C0",
        "nr-dim": "#5A5A7E"
      },
      fontFamily: {
        display: ["Barlow", "system-ui", "sans-serif"],
        body: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"]
      },
      borderRadius: {
        shell: "40px",
        panel: "16px",
        module: "13px",
        chip: "11px"
      },
      boxShadow: {
        shell:
          "0 20px 70px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.02) inset",
        glow: "0 0 0 1px rgba(79,142,247,.15), 0 18px 50px rgba(79,142,247,.08)",
        card: "0 10px 30px rgba(0,0,0,.24)"
      },
      backgroundImage: {
        "nr-page":
          "radial-gradient(circle at 50% 0%, rgba(79, 142, 247, 0.1), transparent 28%), linear-gradient(180deg, #0A0A0F 0%, #08080B 100%)",
        "nr-hero":
          "radial-gradient(circle at 50% 8%, rgba(79, 142, 247, 0.12), transparent 42%)",
        "nr-card-top":
          "linear-gradient(180deg, #161620 0%, rgba(22, 22, 32, 0.2) 100%)"
      }
    }
  },
  plugins: []
};

