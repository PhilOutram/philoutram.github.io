/*
  Carol words for Champagny-en-Vanoise Christmas Carols 2026.

  To add a carol, copy one block and change it:
    id       short unique name, used in links (#silent-night)
    title    shown in the drop-down and as the heading
    lang     "en" for English, "fr" for French (screen readers use this)
    refrain  optional chorus, shown after every verse
    verses   list of verses; each verse is a list of lines

  Carols appear in the drop-down in the order they are listed here.
*/
window.SONGS = [
  {
    id: "o-come-all-ye-faithful",
    title: "O Come, All Ye Faithful",
    lang: "en",
    refrain: [
      "O come, let us adore Him,",
      "O come, let us adore Him,",
      "O come, let us adore Him,",
      "Christ the Lord."
    ],
    verses: [
      [
        "O come, all ye faithful,",
        "Joyful and triumphant,",
        "O come ye, O come ye to Bethlehem;",
        "Come and behold Him,",
        "Born the King of angels:"
      ],
      [
        "Sing, choirs of angels,",
        "Sing in exultation,",
        "Sing, all ye citizens of heaven above!",
        "Glory to God",
        "In the highest:"
      ],
      [
        "Yea, Lord, we greet Thee,",
        "Born this happy morning;",
        "Jesus, to Thee be glory given;",
        "Word of the Father,",
        "Now in flesh appearing:"
      ]
    ]
  },
  {
    id: "silent-night",
    title: "Silent Night",
    lang: "en",
    verses: [
      [
        "Silent night, holy night,",
        "All is calm, all is bright",
        "Round yon Virgin Mother and Child.",
        "Holy Infant so tender and mild,",
        "Sleep in heavenly peace,",
        "Sleep in heavenly peace."
      ],
      [
        "Silent night, holy night!",
        "Shepherds quake at the sight;",
        "Glories stream from heaven afar,",
        "Heavenly hosts sing Alleluia!",
        "Christ the Saviour is born!",
        "Christ the Saviour is born!"
      ],
      [
        "Silent night, holy night,",
        "Son of God, love’s pure light;",
        "Radiant beams from Thy holy face",
        "With the dawn of redeeming grace,",
        "Jesus, Lord, at Thy birth,",
        "Jesus, Lord, at Thy birth."
      ]
    ]
  },
  {
    id: "hark-the-herald",
    title: "Hark! The Herald Angels Sing",
    lang: "en",
    refrain: [
      "Hark! the herald angels sing,",
      "“Glory to the newborn King!”"
    ],
    verses: [
      [
        "Hark! the herald angels sing,",
        "“Glory to the newborn King;",
        "Peace on earth, and mercy mild,",
        "God and sinners reconciled!”",
        "Joyful, all ye nations rise,",
        "Join the triumph of the skies;",
        "With th’angelic host proclaim,",
        "“Christ is born in Bethlehem!”"
      ],
      [
        "Christ, by highest heaven adored;",
        "Christ, the everlasting Lord;",
        "Late in time behold Him come,",
        "Offspring of a virgin’s womb.",
        "Veiled in flesh the Godhead see;",
        "Hail th’incarnate Deity,",
        "Pleased as man with man to dwell,",
        "Jesus, our Emmanuel."
      ],
      [
        "Hail the heaven-born Prince of Peace!",
        "Hail the Sun of Righteousness!",
        "Light and life to all He brings,",
        "Ris’n with healing in His wings.",
        "Mild He lays His glory by,",
        "Born that man no more may die,",
        "Born to raise the sons of earth,",
        "Born to give them second birth."
      ]
    ]
  },
  {
    id: "les-anges-dans-nos-campagnes",
    title: "Les anges dans nos campagnes",
    lang: "fr",
    refrain: [
      "Gloria in excelsis Deo,",
      "Gloria in excelsis Deo."
    ],
    verses: [
      [
        "Les anges dans nos campagnes",
        "Ont entonné l’hymne des cieux,",
        "Et l’écho de nos montagnes",
        "Redit ce chant mélodieux :"
      ],
      [
        "Bergers, pour qui cette fête ?",
        "Quel est l’objet de tous ces chants ?",
        "Quel vainqueur, quelle conquête",
        "Mérite ces cris triomphants ?"
      ],
      [
        "Ils annoncent la naissance",
        "Du libérateur d’Israël,",
        "Et pleins de reconnaissance",
        "Chantent en ce jour solennel :"
      ]
    ]
  },
  {
    id: "il-est-ne",
    title: "Il est né, le divin Enfant",
    lang: "fr",
    refrainFirst: true,
    refrain: [
      "Il est né, le divin Enfant,",
      "Jouez hautbois, résonnez musettes !",
      "Il est né, le divin Enfant,",
      "Chantons tous son avènement !"
    ],
    verses: [
      [
        "Depuis plus de quatre mille ans",
        "Nous le promettaient les prophètes,",
        "Depuis plus de quatre mille ans",
        "Nous attendions cet heureux temps."
      ],
      [
        "Ah ! qu’il est beau, qu’il est charmant !",
        "Ah ! que ses grâces sont parfaites !",
        "Ah ! qu’il est beau, qu’il est charmant !",
        "Qu’il est doux ce divin Enfant !"
      ]
    ]
  }
];
