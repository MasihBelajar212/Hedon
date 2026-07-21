import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palet "Hedon": bold & energik -> navy gelap + teal + oranye
        hedon: {
          base: "#1D2128",     // background utama, navy nyaris hitam
          surface: "#262C35",  // card/section surface (turunan lebih terang dari base)
          teal: "#215E61",     // aksen sekunder -> border, badge, hover
          accent: "#FF9E20",   // aksen utama -> tombol, highlight, CTA
          text: "#F4F2F2",     // teks utama, hampir putih
          muted: "#8FA3A6",    // teks sekunder, abu kehijauan
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
