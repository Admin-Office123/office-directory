// =========================================================
// EASY EDIT FILE
// Change names, suites, and weather settings here only.
// Save the file, then reopen index.html.
// =========================================================

const DIRECTORY_DATA = {
  building: {
    address: "48 VILLAGE CENTRE PLACE",
    subtitle: "Office Directory"
  },

  settings: {
    // Set to 0 if you do NOT want auto-rotation.
    rotateEverySeconds: 0,

    // Only used when rotateEverySeconds is above 0.
    cardsPerPage: 3
  },

  weather: {
    enabled: true,

    // Change these to your city coordinates.
    // Example below is for Markham, Ontario area.
    latitude: 43.859,
    longitude: -79.337,

    cityLabel: "Markham, ON",

    // How often the weather refreshes.
    refreshMinutes: 15
  },

  suites: [
    {
      suiteName: "SUITE 300",
      entries: [
        {
          name: "Nawaz Taub & Wasserman L.L.P. - C.A.'S",
          description: ""
        },
        {
          name: "Mohammed Qureshi, RPA",
          description: ""
        },
        {
          name: "Seemant Thakkar, CGA, CMA, LPA",
          description: ""
        },
        {
          name: "Jang Engineer, FCGA, CPA, LPA",
          description: ""
        },
        {
          name: "Assante Financial Management Ltd.",
          description: ""
        }
      ]
    },
    {
      suiteName: "SUITE 200",
      entries: [
        {
          name: "Sami Syed, CA, CPA",
          description: ""
        },
        {
          name: "Amicus Immigration Consultants Canada Inc.",
          description: ""
        },
        {
          name: "Synechron Canada Inc.",
          description: ""
        }
      ]
    },
    {
      suiteName: "SUITE 100",
      entries: [
        {
          name: "Global Lumber Resources Inc.",
          description: ""
        },
        {
          name: "Umar Choudhry, CPA, LPA",
          description: ""
        },
        {
          name: "Zubair Choudhry, RPA",
          description: ""
        },
        {
          name: "Naseem Qadir, RPA",
          description: ""
        },
        {
          name: "The Society of Professional Accountants of Canada",
          description: ""
        }
      ]
    }
  ]
};
