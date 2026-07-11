const config = {
  theme: {
    extend: {
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at center, rgba(103, 232, 249, 0.14), transparent 65%)",
      },
      boxShadow: {
        glow: "0 0 50px rgba(34, 211, 238, 0.12)",
      },
      keyframes: {
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
};

export default config;
