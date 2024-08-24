const { delay } = require('rxjs');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    screens: {
      'xs': '540px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px', // Add this new breakpoint
    },
    container: {
      center: true,
      padding: '2rem',
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
        '3xl': '1920px', // Add this new container width
      },
    },
    extend: {
      fontSize: {
        // 72px font size, 90px line height, -2% letter spacing
        'display-2xl': ['4.5rem', { lineHeight: '5.625rem', letterSpacing: '-0.02em' }],

        // 60px font size, 72px line height, -2% letter spacing
        'display-xl': ['3.75rem', { lineHeight: '4.5rem', letterSpacing: '-0.02em' }],

        // 48px font size, 60px line height, -2% letter spacing
        'display-lg': ['3rem', { lineHeight: '3.75rem', letterSpacing: '-0.02em' }],

        // 36px font size, 44px line height, -2% letter spacing
        'display-md': ['2.25rem', { lineHeight: '2.75rem', letterSpacing: '-0.02em' }],

        // 30px font size, 38px line height
        'display-sm': ['1.875rem', { lineHeight: '2.375rem' }],

        // 24px font size, 32px line height
        'display-xs': ['1.5rem', { lineHeight: '2rem' }],
      },
      colors: {
        gray: {
          25: '#FCFCFD',
          50: '#F9FAFB',
          100: '#F2F4F7',
          200: '#EAECF0',
          300: '#D0D5DD',
          400: '#98A2B3',
          500: '#667085',
          600: '#475467',
          700: '#344054',
          800: '#1D2939',
          900: '#101828',
        },
        brand: {
          25: '#F5F8FF',
          50: '#EFF4FF',
          100: '#D1E0FF',
          200: '#B2CCFF',
          300: '#84ADFF',
          400: '#528BFF',
          500: '#0A84FF',  // Your main blue color
          600: '#0065D1',
          700: '#0047A1',
          800: '#002F6C',
          900: '#001B3D',
        },
        success: {
          25: '#F6FEF9',
          50: '#ECFDF3',
          100: '#D1FADF',
          200: '#A6F4C5',
          300: '#6CE9A6',
          400: '#32D583',
          500: '#28C76F',  // Your main success color
          600: '#12A454',
          700: '#027A48',
          800: '#05603A',
          900: '#054F31',
        },
        warning: {
          25: '#FFFCF5',
          50: '#FFFAEB',
          100: '#FEF0C7',
          200: '#FEDF89',
          300: '#FEC84B',
          400: '#FDB022',
          500: '#FF9F43',  // Your main warning color
          600: '#DC6803',
          700: '#B54708',
          800: '#93370D',
          900: '#7A2E0E',
        },
        error: {
          25: '#FFFBFA',
          50: '#FEF3F2',
          100: '#FEE4E2',
          200: '#FECDCA',
          300: '#FDA29B',
          400: '#F97066',
          500: '#FF4C51',  // Your main error color
          600: '#D92D20',
          700: '#B42318',
          800: '#912018',
          900: '#7A271A',
        },

        'white': '#ffffff',
        'theme-blue': '#0A84FF',
        'side-menu-active-text': '#2F2B3DE5',
        'side-menu-active-background': '#2F2B3D',
        'side-menu-active-background2': 'rgb(6 11 226 / 4%);',
        'primary-color': '#2F2B3D',
        'primary': 'rgba(47, 43, 61, 0.9)', // #2F2B3D with 90% opacity
        'secondary': 'rgba(47, 43, 61, 0.7)', // #2F2B3D with 70% opacity
        'secondary-main': '#808390',
        'secondary-main-15': 'rgba(128, 131, 144, 0.15)', // #808390 with 16% opacity
        'success-main': "#28C76F",
        'success-main-15': 'rgba(40, 199, 111, 0.15)', // #28C76F with 15% opacity
        'warning-main': '#FF9F43',
        'warning-main-15': 'rgba(255, 159, 67, 0.15)', // #FF9F43 with 16% opacity
        'error-main': "#FF4C51",
        'BG-Brand-2': "#ECF2FC",
        'blue-main': "#0A84FF",
        'blue-main-darker': '#086ACB',
        'blue-dark': '#0C1975',
        'teal': '#07DDB9',
        'light-blue': '##85E2FF',

        indigo: {
          // '600': 'red',
        },

      },
      backgroundImage: {
        'gradient-gray': 'linear-gradient(180deg, #F9FAFB 0%, #EAECF0 100%)',
        'gradient-primary': 'linear-gradient(180deg, #0A84FF 0%, #0065D1 100%)',
        'gradient-success': 'linear-gradient(180deg, #28C76F 0%, #12A454 100%)',
        'gradient-warning': 'linear-gradient(180deg, #FF9F43 0%, #DC6803 100%)',
        'gradient-error': 'linear-gradient(180deg, #FF4C51 0%, #D92D20 100%)',
        'gradient-primary-diagonal': 'linear-gradient(45deg, #0A84FF, #0047A1)',
        'gradient-primary-radial': 'radial-gradient(circle, #0A84FF, #0047A1)',
        'gradient-success-diagonal': 'linear-gradient(135deg, #28C76F, #027A48)',
        'gradient-warning-diagonal': 'linear-gradient(225deg, #FF9F43, #B54708)',
        'gradient-error-diagonal': 'linear-gradient(315deg, #FF4C51, #B42318)',
        'gradient-gray-to-brand': 'linear-gradient(to right, #667085, #0A84FF)',
        'gradient-brand-to-success': 'linear-gradient(to bottom right, #0A84FF, #28C76F)',
        'gradient-warning-to-error': 'linear-gradient(to top left, #FF9F43, #FF4C51)',
      },
      animation: {
        'custom-bounce': 'bounce 4s infinite', // Customize duration here
        fade: 'fadeIn 1.2s ease-in-out',
      },
      keyframes: {
        bounce: {
          '0%, 100%': { transform: 'translateY(-25%)', animationTimingFunction: 'cubic-bezier(0.8,0,1,1)' },
          '50%': { transform: 'none', animationTimingFunction: 'cubic-bezier(0,0,0.2,1)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
      boxShadow: {
        'custom-md': '0px 2px 6px 0px #7367F04D',
        'custom-gray-md': '0px 2px 4px 0px #A5A3AE4D',
        'dashboard-card': '0px 2px 8px 0px rgba(47, 43, 61, 0.12)',
        'dashboard-card-strong': '0px 2px 8px 0px rgba(47, 43, 61, 0.30)',
        'dashboard-header': '0px 2px 8px 0px rgba(47, 43, 61, 0.12)',
        'custom-purple': '0px 2px 6px 0px rgba(115, 103, 240, 0.30)',
        'custom-success': '0px 2px 6px 0px rgba(40, 199, 111, 0.30)',
        'custom-success-strong': '0px 2px 6px 0px rgba(40, 199, 111, 0.45)',

        'tamkeen-shadow': '15px 5px 19.9px 7px rgba(12, 25, 117, 0.07)',
        'tamkeen2-shadow': '0px 2px 16px 1px rgba(12, 25, 117, 0.15)',
        'board-of-directors-shadow': '2px 2px 32px 0px rgba(22, 31, 112, 0.20);',

      },

      textAlignLast: {
        start: 'text-align-last: start;',
        end: 'text-align-last: end;',
        center: 'text-align-last: center;',
        justify: 'text-align-last: justify;',
      },
    },
    zIndex: {
      '0': 0,
      '10': 10,
      '20': 20,
      '30': 30,
      '40': 40,
      '50': 50,
      '99': 99,
      '100': 100,
    },
  },

  plugins: [
    require('@tailwindcss/forms'),
    // require('@tailwindcss/aspect-ratio'),
    function ({ addUtilities }) {
      const newUtilities = {
        '.text-align-last-start': { 'text-align-last': 'start' },
        '.text-align-last-end': { 'text-align-last': 'end' },
        '.text-align-last-center': { 'text-align-last': 'center' },
        '.text-align-last-justify': { 'text-align-last': 'justify' },
      };
      addUtilities(newUtilities, ['responsive', 'hover']);
    },
  ],
}

