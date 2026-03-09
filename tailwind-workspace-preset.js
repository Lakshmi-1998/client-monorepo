const brandLight = '#EADDC7';

module.exports = {
  content: [],
  theme: {
    extend: {
      colors: {
        brand: '#C29340',
        brandLight,
        brandDark: '#AF9362',
        lighter: '#FFFDFA',
        light: '#F1ECE5',
        subTextColor: '#8e8e8e',
        primaryColor: '#222222',
        secondaryColor: '#555555',
        thirdColor: '#757575',
        fourthColor: '#393939',
        darkGray: '#333',
        lightGray: '#555',
        lighterGray: '#777',
        disabled: '#D2D2D2',
        disabledInput: '#F5F5F5',
        disabledText: '#9F9F9F',
        inputBorder: '#FFD488',
        brandError: '#F56B63',
        profileDropdownBg: '#EFEFEF',
        navColor: '#2F2F2F',
        navLinkMobile: '#515151',
        successcolor: '#209E52',
        errorcolor: '#EA4646',
        dropdownText: '#272727',
        chartFirst: '#c5a265',
        chartSecond: '#EADF83',
        chartThird: '#706698',
        lighterBorder: '#EDD5AB',
        disabledLightBorder: '#DADADA',
        lightBorder: '#E2D2B4',
        dashBorder: '#9A9A9A',
        btnDisableBg: '#f2f2f2',
        btnDisableBorder: '#f3f3f3',
        tooltipOverlayBg: '#272727',
        progressColor: '#5c537c',
      },
      borderColor: {
        DEFAULT: brandLight,
      },
      backgroundImage: {
        'split-white-light-left':
          'linear-gradient(to left, #F1ECE5 70% , white 30%);',
        'split-white-light-bottom':
          'linear-gradient(to bottom, #F1ECE5 70% , white 30%);',
        'split-white-light-left-60':
          'linear-gradient(to left, white 60% , #F1ECE5 40%)',
        'split-white-light-left-40':
          'linear-gradient(to left, white 40% , #F1ECE5 40%)',
      },
    },
  },
  // plugins: [require('flowbite/plugin')],
};
