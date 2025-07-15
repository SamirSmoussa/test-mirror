const { delay } = require("rxjs");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./src/**/*.server.html", // Include server-side rendered HTML files, Do not remove
  ],
  purge: {
    enabled: true,
    content: ["./src/**/*.{html,ts}"],
    safelist: ["animate-fade", "animate-fade-fast"], // Keep dynamic classes
  },
  theme: {
    screens: {
      xs: "540px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1420px",
      "3xl": "1920px", // Add this new breakpoint
    },
    container: {
      center: true,
      padding: "2rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px", // Add this new container width
      },
    },
    extend: {
      fontFamily: {
        "ibm-plex-sans": ['"IBM Plex Sans"', "sans-serif"],
      },
      fontSize: {
        // 72px font size, 90px line height, -2% letter spacing
        "display-2xl": [
          "4.5rem",
          { lineHeight: "5.625rem", letterSpacing: "-0.02em" },
        ],

        // 60px font size, 72px line height, -2% letter spacing
        "display-xl": [
          "3.75rem",
          { lineHeight: "4.5rem", letterSpacing: "-0.02em" },
        ],

        // 48px font size, 60px line height, -2% letter spacing
        "display-lg": [
          "3rem",
          { lineHeight: "3.75rem", letterSpacing: "-0.02em" },
        ],

        // 36px font size, 44px line height, -2% letter spacing
        "display-md": [
          "2.25rem",
          { lineHeight: "2.75rem", letterSpacing: "-0.02em" },
        ],

        // 30px font size, 38px line height
        "display-sm": ["1.875rem", { lineHeight: "2.375rem" }],

        // 24px font size, 32px line height
        "display-xs": ["1.5rem", { lineHeight: "2rem" }],

        "desktop-h1": [
          "56px",
          {
            // Desktop H1
            lineHeight: "62px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "tablet-h1": [
          "48px",
          {
            // Tablet H1
            lineHeight: "56px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "mobile-h1": [
          "32px",
          {
            // Mobile H1
            lineHeight: "40px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "desktop-h2": [
          "48px",
          {
            // Desktop H1
            lineHeight: "56px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "tablet-h2": [
          "40px",
          {
            // Tablet H1
            lineHeight: "48px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "mobile-h2": [
          "28px",
          {
            // Mobile H1
            lineHeight: "36px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "desktop-h3": [
          "40px",
          {
            // Desktop H1
            lineHeight: "48px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "tablet-h3": [
          "32px",
          {
            // Tablet H1
            lineHeight: "40px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "mobile-h3": [
          "26px",
          {
            // Mobile H1
            lineHeight: "34px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "desktop-Subtitle1": [
          "32px",
          {
            // Desktop H1
            lineHeight: "40px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "tablet-Subtitle1": [
          "24px",
          {
            // Tablet H1
            lineHeight: "32px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "mobile-Subtitle1": [
          "22px",
          {
            // Mobile H1
            lineHeight: "30px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "desktop-Subtitle2": [
          "24px",
          {
            // Desktop H1
            lineHeight: "30px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "tablet-Subtitle2": [
          "20px",
          {
            // Tablet H1
            lineHeight: "28px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "mobile-Subtitle2": [
          "20px",
          {
            // Mobile H1
            lineHeight: "28px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "Text-l-bold": [
          "18px",
          {
            // Text L Bold
            lineHeight: "24px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "Text-l-Medium": [
          "18px",
          {
            lineHeight: "30px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "Text-l-Reqular": [
          "18px",
          {
            lineHeight: "24px",
            fontWeight: "400",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "Text-M-Bold": [
          "16px",
          {
            lineHeight: "20px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "Text-M-Medium": [
          "16px",
          {
            lineHeight: "20px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "Text-M-Reqular": [
          "16px",
          {
            lineHeight: "20px",
            fontWeight: "400",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "Text-S-Bold": [
          "14px",
          {
            lineHeight: "18px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "Text-S-Medium": [
          "14px",
          {
            lineHeight: "18px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "Text-S-Regular": [
          "14px",
          {
            lineHeight: "18px",
            fontWeight: "400",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],

        "Text-XS-Bold": [
          "12px",
          {
            lineHeight: "16px",
            fontWeight: "700",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "Text-XS-Medium": [
          "12px",
          {
            lineHeight: "16px",
            fontWeight: "500",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
        "Text-XS-Regular": [
          "12px",
          {
            lineHeight: "16px",
            fontWeight: "400",
            fontFamily: '"IBM Plex Sans"',
            fontStyle: "normal",
          },
        ],
      },
      colors: {
        Navy_Blue: {
          light: {
            DEFAULT: "#E6E6F0", // Normal state
            hover: "#D9D9E8", // Hover state
            active: "#B0B0D0", // Active state
          },
          Normal: {
            DEFAULT: "#006",
            hover: "#00005C",
            active: "#000052",
          },
          Dark: {
            DEFAULT: "#00004D",
            hover: "#00003D",
            active: "#00002E",
          },
          Darker: {
            DEFAULT: "#000024",
            hover: "#000024",
            active: "#000024",
          },
        },
        Cobalt_Blue: {
          light: {
            DEFAULT: "#E6ECF7", // Normal state
            hover: "#D9E2F3", // Hover state
            active: "#B0C3E7", // Active state
          },
          Normal: {
            DEFAULT: "#003EB1",
            hover: "#00389F",
            active: "#00328E",
          },
          Dark: {
            DEFAULT: "#002F85",
            hover: "#00256A",
            active: "#001C50",
          },
          Darker: {
            DEFAULT: "#00163E",
            hover: "#00163E",
            active: "#00163E",
          },
        },
        Bright_Navy_Blue: {
          light: {
            DEFAULT: "#E8F1FC", // Normal state
            hover: "#DDEAFB", // Hover state
            active: "#B8D3F7", // Active state
          },
          Normal: {
            DEFAULT: "#1971E5",
            hover: "#1766CE",
            active: "#145AB7",
          },
          Dark: {
            DEFAULT: "#1355AC",
            hover: "#0F4489",
            active: "#0B3367",
          },
          Darker: {
            DEFAULT: "#092850",
            hover: "#092850",
            active: "#092850",
          },
        },
        Maya_Blue: {
          light: {
            DEFAULT: "#EFFAFF", // Normal state
            hover: "#E7F7FF", // Hover state
            active: "#CDEEFF", // Active state
          },
          Normal: {
            DEFAULT: "#5FC8FF",
            hover: "#56B4E6",
            active: "#4CA0CC",
          },
          Dark: {
            DEFAULT: "#4796BF",
            hover: "#397899",
            active: "#2B5A73",
          },
          Darker: {
            DEFAULT: "#214659",
            hover: "#214659",
            active: "#214659",
          },
        },
        Robin_Egg_Blue: {
          light: {
            DEFAULT: "#E8FBF9", // Normal state
            hover: "#DDF9F7", // Hover state
            active: "#B8F3EE", // Active state
          },
          Normal: {
            DEFAULT: "#1AD9C7",
            hover: "#1AD9C7",
            active: "#15AE9F",
          },
          Dark: {
            DEFAULT: "#14A395",
            hover: "#108277",
            active: "#0C625A",
          },
          Darker: {
            DEFAULT: "#094C46",
            hover: "#094C46",
            active: "#094C46",
          },
        },
        Bright_Gray: {
          light: {
            DEFAULT: "#FDFDFD", // Normal state
            hover: "#FCFCFC", // Hover state
            active: "#F9F9F9", // Active state
          },
          Normal: {
            DEFAULT: "#EDEDED",
            hover: "#D5D5D5",
            active: "#BEBEBE",
          },
          Dark: {
            DEFAULT: "#B2B2B2",
            hover: "#8E8E8E",
            active: "#6B6B6B",
          },
          Darker: {
            DEFAULT: "#535353",
            hover: "#535353",
            active: "#535353",
          },
        },
        Black: {
          light: {
            DEFAULT: "#E7E7E7", // Normal state
            hover: "#DBDBDB", // Hover state
            active: "#B6B6B6", // Active state
          },
          Normal: {
            DEFAULT: "#121212",
            hover: "#101010",
            active: "#0E0E0E",
          },
          Dark: {
            DEFAULT: "#0E0E0E",
            hover: "#0B0B0B",
            active: "#080808",
          },
          Darker: {
            DEFAULT: "#060606",
            hover: "#060606",
            active: "#060606",
          },
        },
        gray: {
          25: "#FCFCFD",
          50: "#F9FAFB",
          100: "#F2F4F7",
          200: "#EAECF0",
          300: "#D0D5DD",
          400: "#98A2B3",
          500: "#667085",
          600: "#475467",
          700: "#344054",
          800: "#1D2939",
          900: "#101828",
        },
        brand: {
          25: "#F5F8FF",
          50: "#EFF4FF",
          100: "#D1E0FF",
          200: "#B2CCFF",
          300: "#84ADFF",
          400: "#528BFF",
          500: "#0A84FF", // Your main blue color
          600: "#0065D1",
          700: "#0047A1",
          800: "#002F6C",
          900: "#001B3D",
        },
        success: {
          25: "#F6FEF9",
          50: "#ECFDF3",
          100: "#D1FADF",
          200: "#A6F4C5",
          300: "#6CE9A6",
          400: "#32D583",
          500: "#28C76F", // Your main success color
          600: "#12A454",
          700: "#027A48",
          800: "#05603A",
          900: "#054F31",
        },
        warning: {
          25: "#FFFCF5",
          50: "#FFFAEB",
          100: "#FEF0C7",
          200: "#FEDF89",
          300: "#FEC84B",
          400: "#FDB022",
          500: "#FF9F43", // Your main warning color
          600: "#DC6803",
          700: "#B54708",
          800: "#93370D",
          900: "#7A2E0E",
        },
        error: {
          25: "#FFFBFA",
          50: "#FEF3F2",
          100: "#FEE4E2",
          200: "#FECDCA",
          300: "#FDA29B",
          400: "#F97066",
          500: "#FF4C51", // Your main error color
          600: "#D92D20",
          700: "#B42318",
          800: "#912018",
          900: "#7A271A",
        },

        white: "#ffffff",
        "theme-blue": "#0A84FF",
        "side-menu-active-text": "#2F2B3DE5",
        "side-menu-active-background": "#2F2B3D",
        "side-menu-active-background2": "rgb(6 11 226 / 4%);",
        "primary-color": "#2F2B3D",
        primary: "rgba(47, 43, 61, 0.9)", // #2F2B3D with 90% opacity
        secondary: "rgba(47, 43, 61, 0.7)", // #2F2B3D with 70% opacity
        "secondary-main": "#808390",
        "secondary-main-15": "rgba(128, 131, 144, 0.15)", // #808390 with 16% opacity
        "success-main": "#28C76F",
        "success-main-15": "rgba(40, 199, 111, 0.15)", // #28C76F with 15% opacity
        "warning-main": "#FF9F43",
        "warning-main-15": "rgba(255, 159, 67, 0.15)", // #FF9F43 with 16% opacity
        "error-main": "#FF4C51",
        "BG-Brand-2": "#ECF2FC",
        "blue-main": "#0A84FF",
        "blue-main-darker": "#086ACB",
        "bright-navy-blue": "#1971E5",
        "blue-dark": "#0C1975",
        teal: "#07DDB9",
        "light-blue": "##85E2FF",
        "bright-grey": "#6B6B6B",

        indigo: {
          // '600': 'red',
        },
      },
      boxShadow: {
        // Define the shadows
        //'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)', // Extra small shadow
        //'sm': '0 1px 3px 0 rgba(0, 0, 0, 0.1)',  // Small shadow
        xs: "0px 1.411px 2.821px 0px rgba(16, 24, 40, 0.05)",
        sm: "0px 1.411px 4.232px rgba(16,24,40,0.10), 0px 1.411px 2.821px rgba(16,24,40,0.06)",
        md: "0px 1.411px 2.821px rgba(16,24,40,0.05)",
        lg: "0px 1.411px 2.821px rgba(16,24,40,0.05)",
        xl: "0px 33.857px 67.714px -16.928px rgba(16,24,40,0.18)",
        "2xl": "0px 47.762px 95.524px -23.881px rgba(16,24,40,0.18)",
        "3xl": "0px 45.142px 90.285px -16.928px rgba(16,24,40,0.14)",
        "custom-md": "0px 2px 6px 0px #7367F04D",
        "custom-gray-md": "0px 2px 4px 0px #A5A3AE4D",
        "dashboard-card": "0px 2px 8px 0px rgba(47, 43, 61, 0.12)",
        "dashboard-card-strong": "0px 2px 8px 0px rgba(47, 43, 61, 0.30)",
        "dashboard-header": "0px 2px 8px 0px rgba(47, 43, 61, 0.12)",
        "custom-purple": "0px 2px 6px 0px rgba(115, 103, 240, 0.30)",
        "custom-success": "0px 2px 6px 0px rgba(40, 199, 111, 0.30)",
        "custom-success-strong": "0px 2px 6px 0px rgba(40, 199, 111, 0.45)",

        "tamkeen-shadow": "15px 5px 19.9px 7px rgba(12, 25, 117, 0.07)",
        "tamkeen2-shadow": "0px 2px 16px 1px rgba(12, 25, 117, 0.15)",
        "board-of-directors-shadow":
          "2px 2px 32px 0px rgba(22, 31, 112, 0.20);",

        "nav-dropdown-md":
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 2px 2px 4px 2px rgb(0 0 0 / 0.1)",
      },
      backgroundImage: {
        "gradient-gray": "linear-gradient(180deg, #F9FAFB 0%, #EAECF0 100%)",
        "gradient-primary": "linear-gradient(180deg, #0A84FF 0%, #0065D1 100%)",
        "gradient-success": "linear-gradient(180deg, #28C76F 0%, #12A454 100%)",
        "gradient-warning": "linear-gradient(180deg, #FF9F43 0%, #DC6803 100%)",
        "gradient-error": "linear-gradient(180deg, #FF4C51 0%, #D92D20 100%)",
        "gradient-primary-diagonal": "linear-gradient(45deg, #0A84FF, #0047A1)",
        "gradient-primary-radial": "radial-gradient(circle, #0A84FF, #0047A1)",
        "gradient-success-diagonal":
          "linear-gradient(135deg, #28C76F, #027A48)",
        "gradient-warning-diagonal":
          "linear-gradient(225deg, #FF9F43, #B54708)",
        "gradient-error-diagonal": "linear-gradient(315deg, #FF4C51, #B42318)",
        "gradient-gray-to-brand": "linear-gradient(to right, #667085, #0A84FF)",
        "gradient-brand-to-success":
          "linear-gradient(to bottom right, #0A84FF, #28C76F)",
        "gradient-warning-to-error":
          "linear-gradient(to top left, #FF9F43, #FF4C51)",
      },
      animation: {
        "custom-bounce": "bounce 4s infinite", // Customize duration here
        fade: "fadeIn 1.2s ease-in-out",
        "fade-fast": "fadeIn 1.0s ease-in-out",
      },
      keyframes: {
        bounce: {
          "0%, 100%": {
            transform: "translateY(-25%)",
            animationTimingFunction: "cubic-bezier(0.8,0,1,1)",
          },
          "50%": {
            transform: "none",
            animationTimingFunction: "cubic-bezier(0,0,0.2,1)",
          },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },

        borderRadius: {
          none: "var(--radius-none, 0px)",
          xxs: "var(--radius-xxs, 2px)",
          xs: "var(--radius-xs, 4px)",
          sm: "var(--radius-sm, 6px)",
          md: "var(--radius-md, 8px)",
          lg: "var(--radius-lg, 10px)",
          xl: "var(--radius-xl, 12px)",
          "2xl": "var(--radius-2xl, 16px)",
          "3xl": "var(--radius-3xl, 20px)",
          "4xl": "var(--radius-4xl, 24px)",
          full: "var(--radius-full, 9999px)",
        },
        spacing: {
          1: "4px",
          2: "8px",
          4: "16px",
          6: "24px",
          8: "32px",
          10: "40px",
          12: "48px",
          14: "56px",
          16: "64px",
          18: "72px",
          20: "80px",
          22: "88px",
          24: "96px",
          26: "104px",
          28: "112px",
          30: "120px",
        },
      },

      textAlignLast: {
        start: "text-align-last: start;",
        end: "text-align-last: end;",
        center: "text-align-last: center;",
        justify: "text-align-last: justify;",
      },
      inset: {
        "1rem": "1rem",
        "5rem": "5rem",
        "10rem": "10rem",
      },
    },
    zIndex: {
      0: 0,
      10: 10,
      20: 20,
      30: 30,
      40: 40,
      50: 50,
      99: 99,
      100: 100,
    },
  },

  variants: {
    extend: {
      textColor: ["hover", "active"],
      backgroundColor: ["hover", "active"],
    },
  },

  plugins: [
    require("@tailwindcss/forms"),
    // require('@tailwindcss/aspect-ratio'),
    function ({ addUtilities }) {
      const newUtilities = {
        ".text-align-last-start": { "text-align-last": "start" },
        ".text-align-last-end": { "text-align-last": "end" },
        ".text-align-last-center": { "text-align-last": "center" },
        ".text-align-last-justify": { "text-align-last": "justify" },
      };
      addUtilities(newUtilities, ["responsive", "hover"]);
    },
  ],
};
