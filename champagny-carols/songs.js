/*
  Carol words for Champagny-en-Vanoise Christmas Carols 2026.
  Numbers match the printed booklet "Chants de Noël".

  Each carol:
    number   booklet number (shown in the list)
    id       short unique name, used in links (#silent-night)
    title    shown in the list and as the heading
    lang     "en", "fr" or "de" (screen readers use this)
    refrain  optional chorus, shown after every verse
             (refrainFirst: true also shows it before verse 1)
    verses   a list of verses; each is a list of lines, or
             { label: "Verse 2 · Men", lines: [...] } for a custom heading
    link     instead of verses: a link to find the words elsewhere
             (used for songs still in copyright)
*/
window.SONGS = [
 {
  "number": 1,
  "id": "the-holly-and-the-ivy",
  "title": "The Holly and the Ivy",
  "lang": "en",
  "refrain": [
   "The rising of the sun",
   "And the running of the deer,",
   "The playing of the merry organ,",
   "Sweet singing in the choir."
  ],
  "verses": [
   [
    "The holly and the ivy,",
    "When they are both full grown,",
    "Of all the trees that are in the wood",
    "The holly bears the crown."
   ],
   [
    "The holly bears a blossom,",
    "As white as the lily flower,",
    "And Mary bore sweet Jesus Christ",
    "To be our sweet Saviour."
   ],
   [
    "The holly and the ivy,",
    "When they are both full grown,",
    "Of all the trees that are in the wood",
    "The holly bears the crown."
   ]
  ]
 },
 {
  "number": 2,
  "id": "o-christmas-tree",
  "title": "O Christmas Tree",
  "lang": "en",
  "link": "https://www.classical-music.com/articles/o-christmas-tree-lyrics"
 },
 {
  "number": 2,
  "id": "mon-beau-sapin",
  "title": "Mon beau sapin",
  "lang": "fr",
  "verses": [
   [
    "Mon beau sapin, roi des forêts,",
    "Que j'aime ta verdure !",
    "Mon beau sapin, roi des forêts,",
    "Que j'aime ta verdure !",
    "Quand par l'hiver, bois et guérets",
    "Sont dépouillés de leurs attraits,",
    "Mon beau sapin, roi des forêts,",
    "Tu gardes ta parure.",
    "Mon beau sapin, roi des forêts,",
    "Que j'aime ta verdure !"
   ],
   [
    "Toi que Noël planta chez nous",
    "Au saint anniversaire,",
    "Joli sapin, comme ils sont doux",
    "Et tes bonbons et tes joujoux !",
    "Toi que Noël planta chez nous",
    "Par les mains de ma mère."
   ],
   [
    "Mon beau sapin, tes verts sommets",
    "M'offrent la douce image,",
    "Mon beau sapin, tes verts sommets",
    "Et leur fidèle ombrage",
    "De la foi qui ne ment jamais,",
    "De la constance et de la paix.",
    "Mon beau sapin, tes verts sommets",
    "M'offrent la douce image."
   ]
  ]
 },
 {
  "number": 2,
  "id": "o-tannenbaum",
  "title": "O Tannenbaum",
  "lang": "de",
  "verses": [
   [
    "O Tannenbaum, o Tannenbaum,",
    "Wie treu sind deine Blätter!",
    "Du grünst nicht nur zur Sommerzeit,",
    "Nein, auch im Winter, wenn es schneit.",
    "O Tannenbaum, o Tannenbaum,",
    "Wie grün sind deine Blätter!"
   ],
   [
    "O Tannenbaum, o Tannenbaum,",
    "Du kannst mir sehr gefallen!",
    "Wie oft hat schon zur Winterszeit",
    "Ein Baum von dir mich hoch erfreut!",
    "O Tannenbaum, o Tannenbaum,",
    "Du kannst mir sehr gefallen!"
   ],
   [
    "O Tannenbaum, o Tannenbaum,",
    "Dein Kleid will mich was lehren:",
    "Die Hoffnung und Beständigkeit",
    "Gibt Mut und Kraft zu jeder Zeit!",
    "O Tannenbaum, o Tannenbaum,",
    "Dein Kleid will mich was lehren."
   ]
  ]
 },
 {
  "number": 3,
  "id": "good-king-wenceslas",
  "title": "Good King Wenceslas",
  "lang": "en",
  "verses": [
   {
    "label": "Verse 1",
    "lines": [
     "Good King Wenceslas looked out",
     "On the feast of Stephen,",
     "When the snow lay round about,",
     "Deep and crisp and even;",
     "Brightly shone the moon that night,",
     "Though the frost was cruel,",
     "When a poor man came in sight,",
     "Gath'ring winter fuel."
    ]
   },
   {
    "label": "Verse 2 · Men",
    "lines": [
     "“Hither, page, and stand by me,",
     "If thou know'st it, telling,",
     "Yonder peasant, who is he?",
     "Where and what his dwelling?”"
    ]
   },
   {
    "label": "Verse 2 · Women",
    "lines": [
     "“Sire, he lives a good league hence,",
     "Underneath the mountain,",
     "Right against the forest fence,",
     "By Saint Agnes' fountain.”"
    ]
   },
   {
    "label": "Verse 3",
    "lines": [
     "In his master's steps he trod,",
     "Where the snow lay dinted;",
     "Heat was in the very sod",
     "Which the saint had printed.",
     "Therefore, Christian men, be sure,",
     "Wealth or rank possessing,",
     "Ye who now will bless the poor",
     "Shall yourselves find blessing."
    ]
   }
  ]
 },
 {
  "number": 4,
  "id": "hark-the-herald",
  "title": "Hark! The Herald Angels Sing",
  "lang": "en",
  "refrain": [
   "Hark! the herald angels sing,",
   "“Glory to the new-born King!”"
  ],
  "verses": [
   [
    "Hark! the herald angels sing,",
    "“Glory to the new-born King!",
    "Peace on earth and mercy mild,",
    "God and sinners reconciled!”",
    "Joyful, all ye nations, rise,",
    "Join the triumph of the skies;",
    "With th'angelic host proclaim,",
    "“Christ is born in Bethlehem!”"
   ],
   [
    "Christ, by highest heav'n adored;",
    "Christ, the everlasting Lord;",
    "Late in time behold Him come,",
    "Offspring of the Virgin's womb.",
    "Veiled in flesh the Godhead see;",
    "Hail, the incarnate Deity,",
    "Pleased as man with man to dwell,",
    "Jesus, our Emmanuel!"
   ],
   [
    "Hail the heav'n-born Prince of Peace!",
    "Hail the Sun of Righteousness!",
    "Light and life to all He brings,",
    "Ris'n with healing in His wings.",
    "Mild He lays His glory by,",
    "Born that man no more may die,",
    "Born to raise the sons of earth,",
    "Born to give them second birth."
   ]
  ]
 },
 {
  "number": 5,
  "id": "deck-the-halls",
  "title": "Deck the Halls",
  "lang": "en",
  "verses": [
   [
    "Deck the halls with boughs of holly,",
    "Fa la la la la, la la la la.",
    "'Tis the season to be jolly,",
    "Fa la la la la, la la la la.",
    "Don we now our gay apparel,",
    "Fa la la la la, la la la la.",
    "Troll the ancient Yuletide carol,",
    "Fa la la la la, la la la la."
   ],
   [
    "See the blazing Yule before us,",
    "Fa la la la la, la la la la.",
    "Strike the harp and join the chorus,",
    "Fa la la la la, la la la la.",
    "Follow me in merry measure,",
    "Fa la la la la, la la la la.",
    "While I tell of Yuletide treasure,",
    "Fa la la la la, la la la la."
   ],
   [
    "Fast away the old year passes,",
    "Fa la la la la, la la la la.",
    "Hail the new, ye lads and lasses,",
    "Fa la la la la, la la la la.",
    "Sing we joyous all together,",
    "Fa la la la la, la la la la.",
    "Heedless of the wind and weather,",
    "Fa la la la la, la la la la."
   ]
  ]
 },
 {
  "number": 5,
  "id": "farandole-de-noel",
  "title": "Farandole de Noël",
  "lang": "fr",
  "link": "https://teteamodeler.ouest-france.fr/vip2/nouveaux/expression/fiche261.asp"
 },
 {
  "number": 6,
  "id": "jingle-bells",
  "title": "Jingle Bells",
  "lang": "en",
  "refrain": [
   "Jingle bells, jingle bells,",
   "Jingle all the way!",
   "O what fun it is to ride",
   "In a one-horse open sleigh!",
   "Jingle bells, jingle bells,",
   "Jingle all the way!",
   "O what fun it is to ride",
   "In a one-horse open sleigh!"
  ],
  "verses": [
   [
    "Dashing through the snow",
    "In a one-horse open sleigh,",
    "Over the fields we go,",
    "Laughing all the way;",
    "Bells on bob-tail ring,",
    "Making spirits bright,",
    "O what fun it is to ride and sing",
    "A sleighing song tonight!"
   ],
   [
    "A day or two ago,",
    "I thought I'd take a ride,",
    "And soon Miss Fanny Bright",
    "Was seated by my side;",
    "The horse was lean and lank,",
    "Misfortune seemed his lot;",
    "He got into a drifted bank,",
    "And we, we got upsot."
   ],
   [
    "A day or two ago,",
    "The story I must tell,",
    "I went out on the snow",
    "And on my back I fell;",
    "A gent was riding by",
    "In a one-horse open sleigh,",
    "He laughed as there I sprawling lie,",
    "But quickly drove away."
   ]
  ]
 },
 {
  "number": 6,
  "id": "vive-le-vent",
  "title": "Vive le vent",
  "lang": "fr",
  "link": "https://www.google.com/search?q=Vive+le+vent+paroles"
 },
 {
  "number": 7,
  "id": "ding-dong-merrily",
  "title": "Ding Dong Merrily on High",
  "lang": "en",
  "refrain": [
   "Gloria, hosanna in excelsis!",
   "Gloria, hosanna in excelsis!"
  ],
  "verses": [
   [
    "Ding dong, merrily on high!",
    "In heav'n the bells are ringing;",
    "Ding dong, verily the sky",
    "Is riv'n with angel singing."
   ],
   [
    "E'en so here below, below,",
    "Let steeple bells be swungen,",
    "And io, io, io,",
    "By priest and people sungen."
   ],
   [
    "Pray ye dutifully prime",
    "Your matin chime, ye ringers;",
    "May ye beautifully rhyme",
    "Your evetime song, ye singers."
   ]
  ]
 },
 {
  "number": 8,
  "id": "we-three-kings",
  "title": "We Three Kings of Orient Are",
  "lang": "en",
  "refrain": [
   "O star of wonder, star of light,",
   "Star with royal beauty bright,",
   "Westward leading, still proceeding,",
   "Guide us to thy perfect light."
  ],
  "verses": [
   [
    "We three kings of Orient are;",
    "Bearing gifts we traverse afar,",
    "Field and fountain, moor and mountain,",
    "Following yonder star."
   ],
   [
    "Born a King on Bethlehem's plain,",
    "Gold I bring to crown Him again,",
    "King for ever, ceasing never,",
    "Over us all to reign."
   ],
   [
    "Glorious now behold Him arise;",
    "King and God and sacrifice:",
    "Alleluia, alleluia,",
    "Sounds through the earth and skies."
   ]
  ]
 },
 {
  "number": 9,
  "id": "silent-night",
  "title": "Silent Night",
  "lang": "en",
  "verses": [
   [
    "Silent night, holy night!",
    "All is calm, all is bright",
    "Round yon Virgin, Mother and Child,",
    "Holy Infant so tender and mild,",
    "Sleep in heavenly peace,",
    "Sleep in heavenly peace."
   ],
   [
    "Silent night, holy night!",
    "Shepherds quake at the sight!",
    "Glories stream from heaven afar,",
    "Heavenly hosts sing Alleluia!",
    "Christ the Saviour is born!",
    "Christ the Saviour is born!"
   ],
   [
    "Silent night, holy night!",
    "Son of God, love's pure light,",
    "Radiant beams from Thy holy face,",
    "With the dawn of redeeming grace,",
    "Jesus, Lord, at Thy birth;",
    "Jesus, Lord, at Thy birth."
   ]
  ]
 },
 {
  "number": 9,
  "id": "douce-nuit",
  "title": "Douce nuit, sainte nuit",
  "lang": "fr",
  "link": "https://www.paroles.net/chants-de-noel/paroles-douce-nuit-sainte-nuit"
 },
 {
  "number": 9,
  "id": "stille-nacht",
  "title": "Stille Nacht, heilige Nacht",
  "lang": "de",
  "verses": [
   [
    "Stille Nacht, heilige Nacht!",
    "Alles schläft, einsam wacht",
    "Nur das traute, hochheilige Paar.",
    "Holder Knabe im lockigen Haar,",
    "Schlaf in himmlischer Ruh,",
    "Schlaf in himmlischer Ruh!"
   ],
   [
    "Stille Nacht, heilige Nacht!",
    "Gottes Sohn, o wie lacht",
    "Lieb aus deinem göttlichen Mund,",
    "Da uns schlägt die rettende Stund'.",
    "Christ, in deiner Geburt!",
    "Christ, in deiner Geburt!"
   ],
   [
    "Stille Nacht, heilige Nacht!",
    "Die der Welt Heil gebracht,",
    "Aus des Himmels goldenen Höh'n",
    "Uns der Gnaden Fülle lässt seh'n:",
    "Jesus, in Menschengestalt,",
    "Jesus, in Menschengestalt!"
   ]
  ]
 },
 {
  "number": 10,
  "id": "once-in-royal-davids-city",
  "title": "Once in Royal David's City",
  "lang": "en",
  "verses": [
   [
    "Once in royal David's city",
    "Stood a lowly cattle shed,",
    "Where a mother laid her baby",
    "In a manger for His bed:",
    "Mary was that mother mild,",
    "Jesus Christ her little Child."
   ],
   [
    "He came down to earth from heaven",
    "Who is God and Lord of all,",
    "And His shelter was a stable,",
    "And His cradle was a stall:",
    "With the poor, and meek, and lowly,",
    "Lived on earth our Saviour holy."
   ],
   [
    "Not in that poor lowly stable,",
    "With the oxen standing by,",
    "We shall see Him, but in heaven,",
    "Set at God's right hand on high;",
    "When like stars His children crowned",
    "All in white shall wait around."
   ]
  ]
 },
 {
  "number": 11,
  "id": "away-in-a-manger",
  "title": "Away in a Manger",
  "lang": "en",
  "verses": [
   [
    "Away in a manger,",
    "No crib for a bed,",
    "The little Lord Jesus",
    "Laid down His sweet head;",
    "The stars in the bright sky",
    "Looked down where He lay,",
    "The little Lord Jesus",
    "Asleep on the hay."
   ],
   [
    "The cattle are lowing,",
    "The Baby awakes,",
    "But little Lord Jesus",
    "No crying He makes.",
    "I love Thee, Lord Jesus;",
    "Look down from the sky,",
    "And stay by my side",
    "Until morning is nigh."
   ],
   [
    "Be near me, Lord Jesus;",
    "I ask Thee to stay",
    "Close by me for ever",
    "And love me, I pray.",
    "Bless all the dear children",
    "In Thy tender care,",
    "And fit us for heaven",
    "To live with Thee there."
   ]
  ]
 },
 {
  "number": 12,
  "id": "o-little-town-of-bethlehem",
  "title": "O Little Town of Bethlehem",
  "lang": "en",
  "verses": [
   [
    "O little town of Bethlehem,",
    "How still we see thee lie!",
    "Above thy deep and dreamless sleep",
    "The silent stars go by;",
    "Yet in thy dark streets shineth",
    "The everlasting Light;",
    "The hopes and fears of all the years",
    "Are met in thee tonight."
   ],
   [
    "O morning stars, together",
    "Proclaim the holy birth,",
    "And praises sing to God the King,",
    "And peace to men on earth.",
    "For Christ is born of Mary,",
    "And, gathered all above,",
    "While mortals sleep, the angels keep",
    "Their watch of wondering love."
   ],
   [
    "How silently, how silently",
    "The wondrous gift is given!",
    "So God imparts to human hearts",
    "The blessings of His heaven.",
    "No ear may hear His coming;",
    "But in this world of sin,",
    "Where meek souls will receive Him, still",
    "The dear Christ enters in."
   ]
  ]
 },
 {
  "number": 13,
  "id": "white-christmas",
  "title": "White Christmas",
  "lang": "en",
  "link": "https://genius.com/Irving-berlin-white-christmas-lyrics"
 },
 {
  "number": 14,
  "id": "frosty-the-snowman",
  "title": "Frosty the Snowman",
  "lang": "en",
  "link": "https://www.google.com/search?q=Frosty+the+Snowman+lyrics"
 },
 {
  "number": 15,
  "id": "merry-xmas-everybody",
  "title": "Merry Xmas Everybody",
  "lang": "en",
  "link": "https://www.google.com/search?q=Merry+Xmas+Everybody+Slade+lyrics"
 },
 {
  "number": 16,
  "id": "winter-wonderland",
  "title": "Winter Wonderland",
  "lang": "en",
  "link": "https://www.google.com/search?q=Winter+Wonderland+lyrics"
 },
 {
  "number": 17,
  "id": "petit-papa-noel",
  "title": "Petit Papa Noël",
  "lang": "fr",
  "link": "https://www.google.com/search?q=Petit+Papa+No%C3%ABl+Tino+Rossi+paroles"
 },
 {
  "number": 18,
  "id": "we-wish-you-a-merry-christmas",
  "title": "We Wish You a Merry Christmas",
  "lang": "en",
  "refrain": [
   "Good tidings we bring",
   "To you and your kin;",
   "We wish you a Merry Christmas",
   "And a Happy New Year."
  ],
  "verses": [
   [
    "We wish you a Merry Christmas,",
    "We wish you a Merry Christmas,",
    "We wish you a Merry Christmas",
    "And a Happy New Year."
   ],
   [
    "Now bring us some figgy pudding,",
    "Now bring us some figgy pudding,",
    "Now bring us some figgy pudding,",
    "And bring it out here!"
   ],
   [
    "For we all like figgy pudding,",
    "For we all like figgy pudding,",
    "For we all like figgy pudding,",
    "So bring it out here!"
   ],
   [
    "And we won't go until we've got some,",
    "And we won't go until we've got some,",
    "And we won't go until we've got some,",
    "So bring some out here!"
   ]
  ]
 },
 {
  "number": 19,
  "id": "feliz-navidad",
  "title": "Feliz Navidad",
  "lang": "en",
  "link": "https://www.google.com/search?q=Feliz+Navidad+Jos%C3%A9+Feliciano+lyrics"
 },
 {
  "number": 20,
  "id": "il-est-ne",
  "title": "Il est né, le divin Enfant",
  "lang": "fr",
  "refrain": [
   "Il est né, le divin Enfant,",
   "Jouez hautbois, résonnez musettes !",
   "Il est né, le divin Enfant,",
   "Chantons tous son avènement !"
  ],
  "refrainFirst": true,
  "verses": [
   [
    "Depuis plus de quatre mille ans",
    "Nous le promettaient les prophètes,",
    "Depuis plus de quatre mille ans",
    "Nous attendions cet heureux temps."
   ],
   [
    "Ah ! qu'il est beau, qu'il est charmant !",
    "Ah ! que ses grâces sont parfaites !",
    "Ah ! qu'il est beau, qu'il est charmant !",
    "Qu'il est doux, ce divin Enfant !"
   ],
   [
    "Une étable est son logement,",
    "Un peu de paille est sa couchette,",
    "Une étable est son logement,",
    "Pour un Dieu quel abaissement !"
   ]
  ]
 },
 {
  "number": 21,
  "id": "etoile-des-neiges",
  "title": "Étoile des neiges",
  "lang": "fr",
  "link": "https://www.google.com/search?q=%C3%89toile+des+neiges+paroles"
 },
 {
  "number": 22,
  "id": "o-come-all-ye-faithful",
  "title": "O Come, All Ye Faithful",
  "lang": "en",
  "refrain": [
   "O come, let us adore Him,",
   "O come, let us adore Him,",
   "O come, let us adore Him,",
   "Christ the Lord."
  ],
  "verses": [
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
    "Sing, all ye citizens of heaven above:",
    "Glory to God,",
    "Glory in the highest:"
   ],
   [
    "Yea, Lord, we greet Thee,",
    "Born this happy morning;",
    "Jesus, to Thee be all glory given;",
    "Son of the Father,",
    "Now in flesh appearing:"
   ]
  ]
 },
 {
  "number": 23,
  "id": "twelve-days-of-christmas",
  "title": "The Twelve Days of Christmas",
  "lang": "en",
  "verses": [
   {
    "label": "Day 1",
    "lines": [
     "On the first day of Christmas",
     "My true love gave to me",
     "A partridge in a pear tree."
    ]
   },
   {
    "label": "Day 2",
    "lines": [
     "On the second day of Christmas",
     "My true love gave to me",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 3",
    "lines": [
     "On the third day of Christmas",
     "My true love gave to me",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 4",
    "lines": [
     "On the fourth day of Christmas",
     "My true love gave to me",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 5",
    "lines": [
     "On the fifth day of Christmas",
     "My true love gave to me",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 6",
    "lines": [
     "On the sixth day of Christmas",
     "My true love gave to me",
     "Six geese a-laying,",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 7",
    "lines": [
     "On the seventh day of Christmas",
     "My true love gave to me",
     "Seven swans a-swimming,",
     "Six geese a-laying,",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 8",
    "lines": [
     "On the eighth day of Christmas",
     "My true love gave to me",
     "Eight maids a-milking,",
     "Seven swans a-swimming,",
     "Six geese a-laying,",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 9",
    "lines": [
     "On the ninth day of Christmas",
     "My true love gave to me",
     "Nine ladies dancing,",
     "Eight maids a-milking,",
     "Seven swans a-swimming,",
     "Six geese a-laying,",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 10",
    "lines": [
     "On the tenth day of Christmas",
     "My true love gave to me",
     "Ten lords a-leaping,",
     "Nine ladies dancing,",
     "Eight maids a-milking,",
     "Seven swans a-swimming,",
     "Six geese a-laying,",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 11",
    "lines": [
     "On the eleventh day of Christmas",
     "My true love gave to me",
     "Eleven pipers piping,",
     "Ten lords a-leaping,",
     "Nine ladies dancing,",
     "Eight maids a-milking,",
     "Seven swans a-swimming,",
     "Six geese a-laying,",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   },
   {
    "label": "Day 12",
    "lines": [
     "On the twelfth day of Christmas",
     "My true love gave to me",
     "Twelve drummers drumming,",
     "Eleven pipers piping,",
     "Ten lords a-leaping,",
     "Nine ladies dancing,",
     "Eight maids a-milking,",
     "Seven swans a-swimming,",
     "Six geese a-laying,",
     "Five golden rings,",
     "Four calling birds,",
     "Three French hens,",
     "Two turtle doves,",
     "And a partridge in a pear tree!"
    ]
   }
  ]
 },
 {
  "number": 24,
  "id": "the-first-nowell",
  "title": "The First Nowell",
  "lang": "en",
  "refrain": [
   "Nowell, Nowell, Nowell, Nowell,",
   "Born is the King of Israel."
  ],
  "verses": [
   [
    "The first Nowell the angel did say",
    "Was to certain poor shepherds in fields as they lay;",
    "In fields where they lay keeping their sheep,",
    "On a cold winter's night that was so deep."
   ],
   [
    "They lookèd up and saw a star",
    "Shining in the east beyond them far;",
    "And to the earth it gave great light,",
    "And so it continued both day and night."
   ],
   [
    "And by the light of that same star",
    "Three wise men came from country far;",
    "To seek for a king was their intent,",
    "And to follow the star wherever it went."
   ]
  ]
 },
 {
  "number": 25,
  "id": "calypso-carol",
  "title": "Calypso Carol",
  "lang": "en",
  "link": "https://www.google.com/search?q=Calypso+Carol+See+him+lying+on+a+bed+of+straw+lyrics"
 },
 {
  "number": 26,
  "id": "petit-garcon",
  "title": "Petit garçon",
  "lang": "fr",
  "link": "https://www.google.com/search?q=Petit+gar%C3%A7on+chanson+de+No%C3%ABl+paroles"
 },
 {
  "number": 27,
  "id": "god-rest-ye-merry-gentlemen",
  "title": "God Rest Ye Merry, Gentlemen",
  "lang": "en",
  "refrain": [
   "O tidings of comfort and joy,",
   "Comfort and joy,",
   "O tidings of comfort and joy."
  ],
  "verses": [
   [
    "God rest ye merry, gentlemen,",
    "Let nothing you dismay,",
    "Remember Christ our Saviour",
    "Was born on Christmas Day,",
    "To save us all from Satan's pow'r",
    "When we were gone astray."
   ],
   [
    "In Bethlehem, in Israel,",
    "This blessèd Babe was born,",
    "And laid within a manger",
    "Upon this blessèd morn;",
    "The which His mother Mary",
    "Did nothing take in scorn."
   ],
   [
    "“Fear not then,” said the angel,",
    "“Let nothing you affright,",
    "This day is born a Saviour",
    "Of a pure Virgin bright,",
    "To free all those who trust in Him",
    "From Satan's pow'r and might.”"
   ],
   [
    "God rest ye merry, gentlemen,",
    "Let nothing you dismay,",
    "Remember Christ our Saviour",
    "Was born on Christmas Day,",
    "To save us all from Satan's pow'r",
    "When we were gone astray."
   ]
  ]
 }
];
