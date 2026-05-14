export default {
  config: {
    theme: {
      light: {
        colors: {
          alternative100: "#fff8f8",
          alternative200: "#ffecec",
          alternative500: "#ff8a80",
          alternative600: "#ff5252",
          alternative700: "#ff1744",

          buttonNeutral0: "#f5f5f6",
          buttonPrimary500: "#e53935",
          buttonPrimary600: "#d32f2f",

          danger100: "#ffebee",
          danger200: "#ffcdd2",
          danger500: "#d32f2f",
          danger600: "#c62828",
          danger700: "#b71c1c",

          neutral0: "#ffffff",
          neutral100: "#f7f7f8",
          neutral150: "#f3f3f4",
          neutral200: "#ececec",
          neutral300: "#dcdcdc",
          neutral400: "#bfbfbf",
          neutral500: "#9e9e9e",
          neutral600: "#6e6e6e",
          neutral700: "#4b4b4b",
          neutral800: "#2d2d2d",
          neutral900: "#111111",
          neutral1000: "#000000",

          primary100: "#fff5f5",
          primary200: "#ffd6d6",
          primary500: "#e53935",
          primary600: "#d32f2f",
          primary700: "#b71c1c",

          secondary100: "#fff0f0",
          secondary200: "#ffd1d1",
          secondary500: "#ff6b6b",
          secondary600: "#ff5252",
          secondary700: "#ff3b3b",

          success100: "#e6f4ea",
          success200: "#c8e6c9",
          success500: "#2e7d32",
          success600: "#1b5e20",
          success700: "#145214",

          warning100: "#fff8e1",
          warning200: "#ffecb3",
          warning500: "#ffb300",
          warning600: "#ff9800",
          warning700: "#f57c00",
        },
        shadows: {
          filterShadow:
            "0 1px 2px rgba(16,24,40,0.04), 0 6px 12px rgba(16,24,40,0.06)",
          focus: "0 0 0 3px rgba(229,57,53,0.12)",
          focusShadow:
            "0 8px 20px rgba(229,57,53,0.12), 0 1px 2px rgba(16,24,40,0.06)",
          popupShadow:
            "0 10px 30px rgba(16,24,40,0.12), 0 2px 8px rgba(16,24,40,0.06)",
          tableShadow: "0 2px 6px rgba(16,24,40,0.06)",
        },
      },

      dark: {
        colors: {
          alternative100: "#2a0b0b",
          alternative200: "#371010",
          alternative500: "#ff9b9b",
          alternative600: "#ff6b6b",
          alternative700: "#ff3b3b",

          buttonNeutral0: "#1f1f1f",
          buttonPrimary500: "#ff6b6b",
          buttonPrimary600: "#ff5252",

          danger100: "#3b0a0a",
          danger200: "#521212",
          danger500: "#ff6b6b",
          danger600: "#ff5252",
          danger700: "#ff3b30",

          neutral0: "#0b0b0b",
          neutral100: "#121212",
          neutral150: "#1a1a1a",
          neutral200: "#222222",
          neutral300: "#2b2b2b",
          neutral400: "#373737",
          neutral500: "#4f4f4f",
          neutral600: "#7a7a7a",
          neutral700: "#a0a0a0",
          neutral800: "#cfcfcf",
          neutral900: "#efefef",
          neutral1000: "#ffffff",

          primary100: "#2b0000",
          primary200: "#3a0000",
          primary500: "#ff6b6b",
          primary600: "#ff5252",
          primary700: "#ff3b30",

          secondary100: "#2b0b0b",
          secondary200: "#3d0d0d",
          secondary500: "#ff8a80",
          secondary600: "#ff6b6b",
          secondary700: "#ff3b3b",

          success100: "#07320a",
          success200: "#0e4e17",
          success500: "#6bd17b",
          success600: "#4bb85a",
          success700: "#2e8f3b",

          warning100: "#2b2100",
          warning200: "#3b2b00",
          warning500: "#ffb84d",
          warning600: "#ff9f1a",
          warning700: "#ff8a00",
        },
        shadows: {
          filterShadow:
            "0 1px 2px rgba(0,0,0,0.6), 0 6px 12px rgba(0,0,0,0.64)",
          focus: "0 0 0 3px rgba(255,107,107,0.14)",
          focusShadow:
            "0 8px 20px rgba(255,107,107,0.12), 0 1px 2px rgba(0,0,0,0.6)",
          popupShadow:
            "0 10px 30px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.45)",
          tableShadow: "0 2px 6px rgba(0,0,0,0.5)",
        },
      },
    },
    head: {
      favicon: "https://storage.zmidevelopment.com/apdesi/logo/apdesi.png",
    },
    auth: {
      logo: "https://storage.zmidevelopment.com/apdesi/logo/apdesi.png",
    },
    menu: {
      logo: "https://storage.zmidevelopment.com/apdesi/logo/apdesi.png",
    },
    translations: {
      en: {
        "Auth.form.welcome.title": "CMS Apdesi Merah Putih",
        "Auth.form.welcome.subtitle": "Silakan masuk menggunakan akun Anda",
      },
      id: {
        "Auth.form.welcome.title": "CMS Apdesi Merah Putih",
        "Auth.form.welcome.subtitle": "Silakan masuk menggunakan akun Anda",
      },
    },
  },

  bootstrap() {},
};
