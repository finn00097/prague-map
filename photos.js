// Pictures by place name (as in places.js). Entries with a license are free photos (Wikimedia Commons, Flickr);
// the others are loaded from the venue's or tourist board's own website: ask them before making the map public.
const PHOTOS = {
 "Front-row restaurants on Old Town Square": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Old_Town_Square%2C_Old_Town%2C_Prague.jpg/500px-Old_Town_Square%2C_Old_Town%2C_Prague.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Front-row restaurants on Old Town Square",
   "by": "Christian David",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Old_Town_Square,_Old_Town,_Prague.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Old_Town_Square%2C_Prague%2C_at_dawn.jpg/500px-Old_Town_Square%2C_Prague%2C_at_dawn.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Front-row restaurants on Old Town Square",
   "by": "Z3lvs",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Old_Town_Square,_Prague,_at_dawn.jpg"
  }
 ],
 "Tourist mini-markets on the Royal Route": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Prague_2013-09-13_02.jpg/500px-Prague_2013-09-13_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Tourist mini-markets on the Royal Route",
   "by": "Perituss",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Prague_2013-09-13_02.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/J21_855_Zeltnergasse.jpg/500px-J21_855_Zeltnergasse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Tourist mini-markets on the Royal Route",
   "by": "Falk2",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:J21_855_Zeltnergasse.jpg"
  }
 ],
 "Book tower queue (Idiom)": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Book%27s_Well_in_Prague.jpg/500px-Book%27s_Well_in_Prague.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Book tower queue (Idiom)",
   "by": "Jakub T. Jankiewicz",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Book%27s_Well_in_Prague.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Book_Tower_-_Idiom_IMG_2520.JPG/500px-Book_Tower_-_Idiom_IMG_2520.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Book tower queue (Idiom)",
   "by": "Deror_avi",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Book_Tower_-_Idiom_IMG_2520.JPG"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Book_tower_in_The_Prague_Municipal_Library_at_Marianske_Square._Prague%2C_Czech_Republic%2C_Western_Europe._October_23%2C_2012.jpg/500px-Book_tower_in_The_Prague_Municipal_Library_at_Marianske_Square._Prague%2C_Czech_Republic%2C_Western_Europe._October_23%2C_2012.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Book tower queue (Idiom)",
   "by": "Mstyslav Chernov",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Book_tower_in_The_Prague_Municipal_Library_at_Marianske_Square._Prague,_Czech_Republic,_Western_Europe._October_23,_2012.jpg"
  }
 ],
 "Restaurant on the castle stairs": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Praha%2C_Hrad%C4%8Dany_Radnick%C3%A9_schody_20170905_001.jpg/500px-Praha%2C_Hrad%C4%8Dany_Radnick%C3%A9_schody_20170905_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The castle stairs (not the restaurant itself)",
   "by": "Tilman2007",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Hrad%C4%8Dany_Radnick%C3%A9_schody_20170905_001.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Praha%2C_Radnick%C3%A9_schody.jpg/500px-Praha%2C_Radnick%C3%A9_schody.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The castle stairs (not the restaurant itself)",
   "by": "Richard Mortel",
   "license": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Radnick%C3%A9_schody.jpg"
  }
 ],
 "Grand Café Orient": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/D%C5%AFm_U_%C4%8Dern%C3%A9_Matky_Bo%C5%BE%C3%AD_kav%C3%A1rna_2.jpg/500px-D%C5%AFm_U_%C4%8Dern%C3%A9_Matky_Bo%C5%BE%C3%AD_kav%C3%A1rna_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Grand Café Orient",
   "by": "VitVit",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:D%C5%AFm_U_%C4%8Dern%C3%A9_Matky_Bo%C5%BE%C3%AD_kav%C3%A1rna_2.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Cafe_Grand_Orient_1.jpg/500px-Cafe_Grand_Orient_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Grand Café Orient",
   "by": "Ymblanter",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Cafe_Grand_Orient_1.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Cafe_Grand_Orient_4.jpg/500px-Cafe_Grand_Orient_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Grand Café Orient",
   "by": "Ymblanter",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Cafe_Grand_Orient_4.jpg"
  }
 ],
 "Church of Our Lady before Týn": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Church_of_Our_Lady_before_T%C3%BDn_at_night_2.jpg/500px-Church_of_Our_Lady_before_T%C3%BDn_at_night_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Church of Our Lady before Týn",
   "by": "Nurtenge",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Church_of_Our_Lady_before_T%C3%BDn_at_night_2.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/%D0%A2%D1%8B%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%85%D1%80%D0%B0%D0%BC_%D0%B2_%D0%9F%D1%80%D0%B0%D0%B3%D0%B5_%D0%B7%D0%B8%D0%BC%D0%BE%D0%B9.jpg/500px-%D0%A2%D1%8B%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%85%D1%80%D0%B0%D0%BC_%D0%B2_%D0%9F%D1%80%D0%B0%D0%B3%D0%B5_%D0%B7%D0%B8%D0%BC%D0%BE%D0%B9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Church of Our Lady before Týn",
   "by": "Alina Vozna",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A2%D1%8B%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%85%D1%80%D0%B0%D0%BC_%D0%B2_%D0%9F%D1%80%D0%B0%D0%B3%D0%B5_%D0%B7%D0%B8%D0%BC%D0%BE%D0%B9.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Pra%C5%BEsk%C3%BD_orloj_20240908_101322.jpg/500px-Pra%C5%BEsk%C3%BD_orloj_20240908_101322.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Church of Our Lady before Týn",
   "by": "VANOCE2022",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Pra%C5%BEsk%C3%BD_orloj_20240908_101322.jpg"
  }
 ],
 "St. Nicholas Church (Old Town)": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Church_of_St_Nicholas_Old_Town_Square_%282541116858%29.jpg/500px-Church_of_St_Nicholas_Old_Town_Square_%282541116858%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "St. Nicholas Church (Old Town)",
   "by": "Tony Hisgett",
   "license": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Church_of_St_Nicholas_Old_Town_Square_(2541116858).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Church_of_St_Nicholas_Old_Town_Square_Evening_%282541118876%29.jpg/500px-Church_of_St_Nicholas_Old_Town_Square_Evening_%282541118876%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "St. Nicholas Church (Old Town)",
   "by": "Tony Hisgett",
   "license": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Church_of_St_Nicholas_Old_Town_Square_Evening_(2541118876).jpg"
  }
 ],
 "Astronomical Clock": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Prague_%283337870758%29.jpg/500px-Prague_%283337870758%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Astronomical Clock",
   "by": "jehangreco",
   "license": "CC BY-SA 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Prague_(3337870758).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Pra%C5%BEsk%C3%BD_orloj_20240908_095550.jpg/500px-Pra%C5%BEsk%C3%BD_orloj_20240908_095550.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Astronomical Clock",
   "by": "VANOCE2022",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Pra%C5%BEsk%C3%BD_orloj_20240908_095550.jpg"
  }
 ],
 "Bageterie Boulevard": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Bageterie_Boulevard_objedn%C3%A1vka.jpg/500px-Bageterie_Boulevard_objedn%C3%A1vka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Food from Bageterie Boulevard",
   "by": "V0lkanic",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Bageterie_Boulevard_objedn%C3%A1vka.jpg"
  }
 ],
 "Charles Bridge": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Charles_Bridge_and_Prague_Castle%2C_Prague.jpg/500px-Charles_Bridge_and_Prague_Castle%2C_Prague.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Charles Bridge",
   "by": "Christian David",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Charles_Bridge_and_Prague_Castle,_Prague.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Charles_Bridge_and_Prague_Castle_at_dawn.jpg/500px-Charles_Bridge_and_Prague_Castle_at_dawn.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Charles Bridge",
   "by": "Z3lvs",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Charles_Bridge_and_Prague_Castle_at_dawn.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/18.12.23_Prague_42_%2853410227610%29.jpg/500px-18.12.23_Prague_42_%2853410227610%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Charles Bridge",
   "by": "Donald Judge",
   "license": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:18.12.23_Prague_42_(53410227610).jpg"
  }
 ],
 "Old Prague bookshop (Judith Tower)": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Mal%C3%A1_Strana_Bridge_Tower%2C_Prague%2C_August_2025.jpg/500px-Mal%C3%A1_Strana_Bridge_Tower%2C_Prague%2C_August_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Bridge towers beside the bookshop",
   "by": "Kawon Kez Sel",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Mal%C3%A1_Strana_Bridge_Tower,_Prague,_August_2025.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/J21_880_Kleinseitner_Br%C3%BCckent%C3%BCrme.jpg/500px-J21_880_Kleinseitner_Br%C3%BCckent%C3%BCrme.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Bridge towers beside the bookshop",
   "by": "Falk2",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:J21_880_Kleinseitner_Br%C3%BCckent%C3%BCrme.jpg"
  }
 ],
 "Malá Strana market": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Praha%2C_Mal%C3%A1_Strana%2C_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD.jpg/500px-Praha%2C_Mal%C3%A1_Strana%2C_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Malá Strana market",
   "by": "Aktron",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Mal%C3%A1_Strana,_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Praha%2C_Mal%C3%A1_Strana%2C_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD_02.jpg/500px-Praha%2C_Mal%C3%A1_Strana%2C_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Malá Strana market",
   "by": "Aktron",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Mal%C3%A1_Strana,_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD_02.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Praha%2C_Mal%C3%A1_Strana%2C_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD_04.jpg/500px-Praha%2C_Mal%C3%A1_Strana%2C_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Malá Strana market",
   "by": "Aktron",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Mal%C3%A1_Strana,_trhy_na_Malostransk%C3%A9m_n%C3%A1m%C4%9Bst%C3%AD_04.jpg"
  }
 ],
 "Kafe & hrnky": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Praha%2C_Kafe_a_hrnky%2C_dvorek_%281%29.jpg/500px-Praha%2C_Kafe_a_hrnky%2C_dvorek_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kafe & hrnky",
   "by": "Palickap",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Kafe_a_hrnky,_dvorek_(1).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Praha%2C_Kafe_a_hrnky%2C_dvorek_%282%29.jpg/500px-Praha%2C_Kafe_a_hrnky%2C_dvorek_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kafe & hrnky",
   "by": "Palickap",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Kafe_a_hrnky,_dvorek_(2).jpg"
  }
 ],
 "Vojanovy sady": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Vojanovy_sady_05-2023_%2814%29.jpg/500px-Vojanovy_sady_05-2023_%2814%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vojanovy sady",
   "by": "Marie Čcheidzeová",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Vojanovy_sady_05-2023_(14).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Praha%2C_Vojanovy_sady%2C_terasa_%283%29.jpg/500px-Praha%2C_Vojanovy_sady%2C_terasa_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vojanovy sady",
   "by": "Palickap",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Vojanovy_sady,_terasa_(3).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Praha%2C_Vojanovy_sady%2C_lavi%C4%8Dky_%281%29.jpg/500px-Praha%2C_Vojanovy_sady%2C_lavi%C4%8Dky_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vojanovy sady",
   "by": "Palickap",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Vojanovy_sady,_lavi%C4%8Dky_(1).jpg"
  }
 ],
 "Kunsthalle Praha café": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Kunsthalle_Praha_Caf%C3%A9.jpg/500px-Kunsthalle_Praha_Caf%C3%A9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kunsthalle Praha café",
   "by": "Filip Šlapal",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kunsthalle_Praha_Caf%C3%A9.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Kunsthalle_Praha%2C_March_2026.jpg/500px-Kunsthalle_Praha%2C_March_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kunsthalle Praha café",
   "by": "MShestakov",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Kunsthalle_Praha,_March_2026.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Kunsthalle_Praha_Building.jpg/500px-Kunsthalle_Praha_Building.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kunsthalle Praha café",
   "by": "Lukáš Masner",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kunsthalle_Praha_Building.jpg"
  }
 ],
 "Café Šternberk": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Praha%2C_%C5%A0ternbersk%C3%BD_pal%C3%A1c%2C_n%C3%A1dvo%C5%99%C3%AD.jpg/500px-Praha%2C_%C5%A0ternbersk%C3%BD_pal%C3%A1c%2C_n%C3%A1dvo%C5%99%C3%AD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Courtyard of Šternberk Palace, home of the café",
   "by": "Richard Mortel",
   "license": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_%C5%A0ternbersk%C3%BD_pal%C3%A1c,_n%C3%A1dvo%C5%99%C3%AD.jpg"
  }
 ],
 "Kuchyň": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Salmovsk%C3%BD_Pal%C3%A1c%2C_Hrad%C4%8Dany%2C_Praha%2C_Hlavn%C3%AD_M%C4%9Bsto_Praha%2C_%C4%8Cesk%C3%A1_Republika_%2848790744311%29.jpg/500px-Salmovsk%C3%BD_Pal%C3%A1c%2C_Hrad%C4%8Dany%2C_Praha%2C_Hlavn%C3%AD_M%C4%9Bsto_Praha%2C_%C4%8Cesk%C3%A1_Republika_%2848790744311%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Salm Palace, home of Kuchyň",
   "by": "Warren LeMay",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Salmovsk%C3%BD_Pal%C3%A1c,_Hrad%C4%8Dany,_Praha,_Hlavn%C3%AD_M%C4%9Bsto_Praha,_%C4%8Cesk%C3%A1_Republika_(48790744311).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Salmovsk%C3%BD_pal%C3%A1c_zdola.jpg/500px-Salmovsk%C3%BD_pal%C3%A1c_zdola.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Salm Palace, home of Kuchyň",
   "by": "VitVit",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Salmovsk%C3%BD_pal%C3%A1c_zdola.jpg"
  }
 ],
 "Vítkov Monument and viewpoint": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/%C5%BDi%C5%BEka_nad_Prahou.jpg/500px-%C5%BDi%C5%BEka_nad_Prahou.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vítkov Monument and viewpoint",
   "by": "Jiří Ullrich",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%C5%BDi%C5%BEka_nad_Prahou.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/N%C3%A1rodn%C3%AD_pam%C3%A1tn%C3%ADk_na_V%C3%ADtkov%C4%9B_%28CZ%29_-_%D0%9D%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B8_%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA_%D0%BD%D0%B0_%D0%92%D0%B8%D1%82%D0%BA%D0%BE%D0%B2%D1%83_%28SR%29_18.jpg/500px-N%C3%A1rodn%C3%AD_pam%C3%A1tn%C3%ADk_na_V%C3%ADtkov%C4%9B_%28CZ%29_-_%D0%9D%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B8_%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA_%D0%BD%D0%B0_%D0%92%D0%B8%D1%82%D0%BA%D0%BE%D0%B2%D1%83_%28SR%29_18.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vítkov Monument and viewpoint",
   "by": "MirkoS18",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:N%C3%A1rodn%C3%AD_pam%C3%A1tn%C3%ADk_na_V%C3%ADtkov%C4%9B_(CZ)_-_%D0%9D%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B8_%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA_%D0%BD%D0%B0_%D0%92%D0%B8%D1%82%D0%BA%D0%BE%D0%B2%D1%83_(SR)_18.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/V%C3%ADtkov_memorial.jpg/500px-V%C3%ADtkov_memorial.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vítkov Monument and viewpoint",
   "by": "Spicak.Jakub",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:V%C3%ADtkov_memorial.jpg"
  }
 ],
 "Old railway tunnel and Prague's \"High Line\"": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Vitkovsky_tunel.jpg/500px-Vitkovsky_tunel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Old railway tunnel and Prague's \"High Line\"",
   "by": "Vojtech Kovács",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Vitkovsky_tunel.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/V%C3%ADtkovsk%C3%BD_tunel%2C_cyklostezka%2C_od_Krejc%C3%A1rku.jpg/500px-V%C3%ADtkovsk%C3%BD_tunel%2C_cyklostezka%2C_od_Krejc%C3%A1rku.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Old railway tunnel and Prague's \"High Line\"",
   "by": "ŠJů",
   "license": "CC BY-SA 3.0",
   "page": "https://commons.wikimedia.org/wiki/File:V%C3%ADtkovsk%C3%BD_tunel,_cyklostezka,_od_Krejc%C3%A1rku.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Star%C3%BD_V%C3%ADtkovsk%C3%BD_tunel_v_noci.jpg/500px-Star%C3%BD_V%C3%ADtkovsk%C3%BD_tunel_v_noci.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Old railway tunnel and Prague's \"High Line\"",
   "by": "Ladislav Boháč",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Star%C3%BD_V%C3%ADtkovsk%C3%BD_tunel_v_noci.jpg"
  }
 ],
 "Bethlehem Chapel, Žižkov": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Betl%C3%A9msk%C3%A1_kaple_%C5%BDi%C5%BEkov_04.jpg/500px-Betl%C3%A9msk%C3%A1_kaple_%C5%BDi%C5%BEkov_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Bethlehem Chapel, Žižkov",
   "by": "Hedvika Šimková",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Betl%C3%A9msk%C3%A1_kaple_%C5%BDi%C5%BEkov_04.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/%C5%BDi%C5%BEkov_Betl%C3%A9msk%C3%A1_kaple_pr%C5%AF%C4%8Del%C3%AD.jpg/500px-%C5%BDi%C5%BEkov_Betl%C3%A9msk%C3%A1_kaple_pr%C5%AF%C4%8Del%C3%AD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Bethlehem Chapel, Žižkov",
   "by": "VitVit",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%C5%BDi%C5%BEkov_Betl%C3%A9msk%C3%A1_kaple_pr%C5%AF%C4%8Del%C3%AD.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/%C5%BDi%C5%BEkov_Betl%C3%A9msk%C3%A1_kaple_7.jpg/500px-%C5%BDi%C5%BEkov_Betl%C3%A9msk%C3%A1_kaple_7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Bethlehem Chapel, Žižkov",
   "by": "VitVit",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%C5%BDi%C5%BEkov_Betl%C3%A9msk%C3%A1_kaple_7.jpg"
  }
 ],
 "Dejvická Nádražka": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Praha-Dejvice_stani%C4%8Dn%C3%AD_budova_%28z%C3%A1%C5%99%C3%AD_2024%29.jpg/500px-Praha-Dejvice_stani%C4%8Dn%C3%AD_budova_%28z%C3%A1%C5%99%C3%AD_2024%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Praha-Dejvice station, next to the pub",
   "by": "Vojtasekd",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha-Dejvice_stani%C4%8Dn%C3%AD_budova_(z%C3%A1%C5%99%C3%AD_2024).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Praha-Dejvice%2C_pohled_ze_Svatov%C3%ADtsk%C3%A9ho_mostu.jpg/500px-Praha-Dejvice%2C_pohled_ze_Svatov%C3%ADtsk%C3%A9ho_mostu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Praha-Dejvice station, next to the pub",
   "by": "Bilykralik16",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha-Dejvice,_pohled_ze_Svatov%C3%ADtsk%C3%A9ho_mostu.jpg"
  }
 ],
 "Vyšehrad": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Vysehrad_as_seen_over_the_Vltava_from_Cisarska_louka_732_cropped.jpg/500px-Vysehrad_as_seen_over_the_Vltava_from_Cisarska_louka_732_cropped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vyšehrad",
   "by": "Jirka.h23",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Vysehrad_as_seen_over_the_Vltava_from_Cisarska_louka_732_cropped.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Praha_2%2C_Pevnost_Vy%C5%A1ehrad_20170808_019.jpg/500px-Praha_2%2C_Pevnost_Vy%C5%A1ehrad_20170808_019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vyšehrad",
   "by": "Tilman2007",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha_2,_Pevnost_Vy%C5%A1ehrad_20170808_019.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Prague_%2850179513487%29.jpg/500px-Prague_%2850179513487%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Vyšehrad",
   "by": "Jorge Franganillo",
   "license": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Prague_(50179513487).jpg"
  }
 ],
 "HolKa footbridge": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/HolKa.jpg/500px-HolKa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "HolKa footbridge",
   "by": "Petr Vodička",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:HolKa.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Most-HolKa3.jpg/500px-Most-HolKa3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "HolKa footbridge",
   "by": "Petr Vodička",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Most-HolKa3.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Visiting_Prague_1.6.jpg/500px-Visiting_Prague_1.6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "HolKa footbridge",
   "by": "Ferfive",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Visiting_Prague_1.6.jpg"
  }
 ],
 "Dvorecký Bridge": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Dvoreck%C3%BD_most.jpg/500px-Dvoreck%C3%BD_most.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Dvorecký Bridge",
   "by": "At137",
   "license": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Dvoreck%C3%BD_most.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Dvoreck%C3%BD_most_kr%C3%A1tce_po_otev%C5%99en%C3%AD_%28stav_25._4._2026%29_%2812%29.jpg/500px-Dvoreck%C3%BD_most_kr%C3%A1tce_po_otev%C5%99en%C3%AD_%28stav_25._4._2026%29_%2812%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Dvorecký Bridge",
   "by": "MartinVeselka",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Dvoreck%C3%BD_most_kr%C3%A1tce_po_otev%C5%99en%C3%AD_(stav_25._4._2026)_(12).jpg"
  }
 ],
 "Rudolfinum gallery and café": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Rudolfinum_%28Prague%29.jpg/500px-Rudolfinum_%28Prague%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Rudolfinum gallery and café",
   "by": "Einaz80",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Rudolfinum_(Prague).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Rudolfinum_2026.jpg/500px-Rudolfinum_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Rudolfinum gallery and café",
   "by": "V0lkanic",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Rudolfinum_2026.jpg"
  }
 ],
 "Colloredo-Mansfeld Palace": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_15.jpg/500px-Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_15.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Colloredo-Mansfeld Palace",
   "by": "Václav Štorek",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_15.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_20.jpg/500px-Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_20.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Colloredo-Mansfeld Palace",
   "by": "Václav Štorek",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_20.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_12.jpg/500px-Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Colloredo-Mansfeld Palace",
   "by": "Václav Štorek",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Colloredo-Mansfeldsk%C3%BD_pal%C3%A1c_12.jpg"
  }
 ],
 "Signal Space": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Starom%C4%9Bstsk%C3%A1_tr%C5%BEnice%2C_malby_v_chodb%C4%9B.jpg/500px-Starom%C4%9Bstsk%C3%A1_tr%C5%BEnice%2C_malby_v_chodb%C4%9B.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Old market hall entrance passage, where Signal Space is",
   "by": "ŠJů",
   "license": "CC BY-SA 3.0",
   "page": "https://commons.wikimedia.org/wiki/File:Starom%C4%9Bstsk%C3%A1_tr%C5%BEnice,_malby_v_chodb%C4%9B.jpg"
  }
 ],
 "Masaryk Station (trains to Nelahozeves)": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Praha_Masarykovo_n%C3%A1dra%C5%BE%C3%AD_-_20250727_123819.jpg/500px-Praha_Masarykovo_n%C3%A1dra%C5%BE%C3%AD_-_20250727_123819.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Masaryk Station (trains to Nelahozeves)",
   "by": "Pere López Brosa",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha_Masarykovo_n%C3%A1dra%C5%BE%C3%AD_-_20250727_123819.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Praha_Masarykovo_nadrazi_-_interier_%287%29.jpg/500px-Praha_Masarykovo_nadrazi_-_interier_%287%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Masaryk Station (trains to Nelahozeves)",
   "by": "Dariusz Sieczkowski",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha_Masarykovo_nadrazi_-_interier_(7).jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Praha_Masarykovo_nadrazi_-_exterier_%285%29.jpg/500px-Praha_Masarykovo_nadrazi_-_exterier_%285%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Masaryk Station (trains to Nelahozeves)",
   "by": "Dariusz Sieczkowski",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha_Masarykovo_nadrazi_-_exterier_(5).jpg"
  }
 ],
 "Nelahozeves Castle": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Zamek_nelahozeves_2023_a.jpg/500px-Zamek_nelahozeves_2023_a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Nelahozeves Castle",
   "by": "Lucie Voříšková",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Zamek_nelahozeves_2023_a.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Z%C3%A1mek_Nelahozeves_a_most.jpg/500px-Z%C3%A1mek_Nelahozeves_a_most.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Nelahozeves Castle",
   "by": "ŠJů",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Nelahozeves_a_most.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Z%C3%A1mek_Nelahozeves%2C_od_severu_%2801%29.jpg/500px-Z%C3%A1mek_Nelahozeves%2C_od_severu_%2801%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Nelahozeves Castle",
   "by": "ŠJů",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Nelahozeves,_od_severu_(01).jpg"
  }
 ],
 "Dvořák's birth house": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Nelahozeves-rodn%C3%BD-d%C5%AFm-Anton%C3%ADna-Dvo%C5%99%C3%A1ka2017.jpg/500px-Nelahozeves-rodn%C3%BD-d%C5%AFm-Anton%C3%ADna-Dvo%C5%99%C3%A1ka2017.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Dvořák's birth house",
   "by": "Ben Skála, Benfoto",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Nelahozeves-rodn%C3%BD-d%C5%AFm-Anton%C3%ADna-Dvo%C5%99%C3%A1ka2017.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Innenhof_des_Geburtshauses_von_Anton%C3%ADn_Dvo%C5%99%C3%A1k.JPG/500px-Innenhof_des_Geburtshauses_von_Anton%C3%ADn_Dvo%C5%99%C3%A1k.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Dvořák's birth house",
   "by": "Derbrauni",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Innenhof_des_Geburtshauses_von_Anton%C3%ADn_Dvo%C5%99%C3%A1k.JPG"
  }
 ],
 "Central Bohemian Museum and Archevita": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Roztoky_%E2%80%93_z%C3%A1mek_%28tvrz%29_03.jpg/500px-Roztoky_%E2%80%93_z%C3%A1mek_%28tvrz%29_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Central Bohemian Museum and Archevita",
   "by": "Skot",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Roztoky_%E2%80%93_z%C3%A1mek_(tvrz)_03.jpg"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Z%C3%A1mek_Roztoky.jpg/500px-Z%C3%A1mek_Roztoky.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Central Bohemian Museum and Archevita",
   "by": "Itsd-foto",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Roztoky.jpg"
  }
 ],
 "Kolacherie": [
  {
   "src": "https://www.kolacherie.cz/wp-content/uploads/cover-fb.jpg",
   "alt": "Kolacherie",
   "page": "https://www.kolacherie.cz",
   "by": "kolacherie.cz"
  },
  {
   "src": "https://www.kolacherie.cz/wp-content/uploads/kolace-023-1024x1024.jpg",
   "alt": "Kolacherie",
   "page": "https://www.kolacherie.cz",
   "by": "kolacherie.cz"
  },
  {
   "src": "https://www.kolacherie.cz/wp-content/uploads/slider-6.jpg",
   "alt": "Kolacherie",
   "page": "https://www.kolacherie.cz",
   "by": "kolacherie.cz"
  }
 ],
 "Divadlo v Celetné café": [
  {
   "src": "https://cdn.kudyznudy.cz/files/f1/f1e15c2b-617f-4122-81ac-32c37d0e868e.webp?v=20261130162658",
   "alt": "Divadlo v Celetné café",
   "page": "https://www.kudyznudy.cz/aktivity/divadlo-v-celetne",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/74/74621d8a-2c48-4426-bb7e-406fa0af9efe.webp?v=20261130162658",
   "alt": "Divadlo v Celetné café",
   "page": "https://www.kudyznudy.cz/aktivity/divadlo-v-celetne",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.praguecitytourism.city/2024/02/27092248/IMG_0018.jpg",
   "alt": "Divadlo v Celetné café",
   "page": "https://prague.eu/cs/objevujte/divadlo-v-celetne/",
   "by": "prague.eu"
  }
 ],
 "Karolinum Bookshop": [
  {
   "src": "https://www.praha1.cz/app/uploads/2020/05/DSC2842-1-1024x768.jpg",
   "alt": "Karolinum Bookshop",
   "page": "https://www.praha1.cz/lide-ctete-praha-1podporuje-knihkupectvi-a-antikvariaty-ii/",
   "by": "praha1.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2020/05/DSC2827-1-1024x768.jpg",
   "alt": "Karolinum Bookshop",
   "page": "https://www.praha1.cz/lide-ctete-praha-1podporuje-knihkupectvi-a-antikvariaty-ii/",
   "by": "praha1.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2020/05/BezNazvu_HDR2-1024x768.jpg",
   "alt": "Karolinum Bookshop",
   "page": "https://www.praha1.cz/lide-ctete-praha-1podporuje-knihkupectvi-a-antikvariaty-ii/",
   "by": "praha1.cz"
  }
 ],
 "Pasta Fresca": [
  {
   "src": "https://pastafresca.ambi.cz/cf-image?url=https%3A%2F%2Fdata.eu.cntmbr.com%2Fambiente%2Fambiente-prod%2F3668ee2c-fd46-4a73-98d2-2ea496eaeca1.jpeg&width=1920&quality=75&format=auto",
   "alt": "Pasta Fresca",
   "page": "https://pastafresca.ambi.cz/",
   "by": "pastafresca.ambi.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Praha%2C_Star%C3%A9_M%C4%9Bsto%2C_Celetn%C3%A1_01.jpg/500px-Praha%2C_Star%C3%A9_M%C4%9Bsto%2C_Celetn%C3%A1_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Celetná street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Star%C3%A9_M%C4%9Bsto,_Celetn%C3%A1_01.jpg",
   "by": "Daniel Baránek",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Mincovna": [
  {
   "src": "https://www.restauracemincovna.cz/wp-content/uploads/2023/07/foto.jpeg",
   "alt": "Mincovna",
   "page": "https://www.restauracemincovna.cz/",
   "by": "restauracemincovna.cz"
  },
  {
   "src": "https://www.restauracemincovna.cz/wp-content/uploads/2026/09/A7R00700-ve-stredni-velikosti-rotated.jpeg",
   "alt": "Mincovna",
   "page": "https://www.restauracemincovna.cz/",
   "by": "restauracemincovna.cz"
  },
  {
   "src": "https://www.restauracemincovna.cz/wp-content/uploads/2021/11/DSC_3811-kopie.jpeg",
   "alt": "Mincovna",
   "page": "https://www.restauracemincovna.cz/",
   "by": "restauracemincovna.cz"
  }
 ],
 "420 Restaurant": [
  {
   "src": "https://www.420restaurant.cz/img/og-420.jpg",
   "alt": "420 Restaurant",
   "page": "https://www.420restaurant.cz/en/",
   "by": "420restaurant.cz"
  },
  {
   "src": "https://www.420restaurant.cz/img/cover/desktop/2.jpg?v=1788430028",
   "alt": "420 Restaurant",
   "page": "https://www.420restaurant.cz/en/",
   "by": "420restaurant.cz"
  },
  {
   "src": "https://www.420restaurant.cz/img/rest/desktop/2.jpg?v=1777552847",
   "alt": "420 Restaurant",
   "page": "https://www.420restaurant.cz/en/",
   "by": "420restaurant.cz"
  }
 ],
 "Las Adelitas": [
  {
   "src": "https://www.lasadelitas.cz/data/files/page/TacoHeader.jpg",
   "alt": "Las Adelitas",
   "page": "https://www.lasadelitas.cz/",
   "by": "lasadelitas.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/The_streets_of_Prague_%2852346384189%29.jpg/500px-The_streets_of_Prague_%2852346384189%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Malé náměstí, the square outside",
   "page": "https://commons.wikimedia.org/wiki/File:The_streets_of_Prague_(52346384189).jpg",
   "by": "Daniel from Glasgow, United Kingdom",
   "license": "CC BY 2.0"
  }
 ],
 "Střídačka": [
  {
   "src": "https://www.stridacka.cz/img/galerie/6.jpg",
   "alt": "Střídačka",
   "page": "https://www.stridacka.cz",
   "by": "stridacka.cz"
  },
  {
   "src": "https://www.stridacka.cz/img/galerie/3.jpg",
   "alt": "Střídačka",
   "page": "https://www.stridacka.cz",
   "by": "stridacka.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Praha%2C_T%C3%BDnsk%C3%A1_uli%C4%8Dka_01.JPG/500px-Praha%2C_T%C3%BDnsk%C3%A1_uli%C4%8Dka_01.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Týnská, the lane outside",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_T%C3%BDnsk%C3%A1_uli%C4%8Dka_01.JPG",
   "by": "Sefjo",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Zvon, House at the Stone Bell": [
  {
   "src": "https://live.staticflickr.com/7165/6661598957_acc5e5996a_b.jpg",
   "alt": "Zvon, House at the Stone Bell",
   "page": "https://www.flickr.com/photos/7776449@N06/6661598957",
   "by": "elPadawan",
   "license": "CC BY-SA 2.0"
  },
  {
   "src": "https://live.staticflickr.com/7026/6661605695_f986bdd4a4_b.jpg",
   "alt": "Zvon, House at the Stone Bell",
   "page": "https://www.flickr.com/photos/7776449@N06/6661605695",
   "by": "elPadawan",
   "license": "CC BY-SA 2.0"
  },
  {
   "src": "https://live.staticflickr.com/7038/6929430941_215f695fbd_b.jpg",
   "alt": "Zvon, House at the Stone Bell",
   "page": "https://www.flickr.com/photos/7776449@N06/6929430941",
   "by": "elPadawan",
   "license": "CC BY-SA 2.0"
  }
 ],
 "Hany Bany": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Star%C3%A9_M%C4%9Bsto%2C_Veleslav%C3%ADnova%2C_od_Valentinsk%C3%A9.jpg/500px-Star%C3%A9_M%C4%9Bsto%2C_Veleslav%C3%ADnova%2C_od_Valentinsk%C3%A9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The street and neighbouring houses",
   "page": "https://commons.wikimedia.org/wiki/File:Star%C3%A9_M%C4%9Bsto,_Veleslav%C3%ADnova,_od_Valentinsk%C3%A9.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Kaprova_49_%28Prag%29.jpg/500px-Kaprova_49_%28Prag%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The street and neighbouring houses",
   "page": "https://commons.wikimedia.org/wiki/File:Kaprova_49_(Prag).jpg",
   "by": "Ricardalovesmonuments",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Krčma, Kostečná": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Star%C3%A9_M%C4%9Bsto%2C_Koste%C4%8Dn%C3%A1%2C_od_Pa%C5%99%C3%AD%C5%BEsk%C3%A9_k_Du%C5%A1n%C3%AD.jpg/500px-Star%C3%A9_M%C4%9Bsto%2C_Koste%C4%8Dn%C3%A1%2C_od_Pa%C5%99%C3%AD%C5%BEsk%C3%A9_k_Du%C5%A1n%C3%AD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kostečná street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Star%C3%A9_M%C4%9Bsto,_Koste%C4%8Dn%C3%A1,_od_Pa%C5%99%C3%AD%C5%BEsk%C3%A9_k_Du%C5%A1n%C3%AD.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Kostecna_3_%28Prag%29.jpg/500px-Kostecna_3_%28Prag%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kostečná street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Kostecna_3_(Prag).jpg",
   "by": "Ricardalovesmonuments",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Crème de la Crème": [
  {
   "src": "https://www.cremedelacreme.cz/res/crc-1874723075/events/images/1090x1090crop/731745-m2-943891021-18503248609110786-7938815970696676465-n.jpg",
   "alt": "Crème de la Crème",
   "page": "https://www.cremedelacreme.cz/cs/",
   "by": "cremedelacreme.cz"
  },
  {
   "src": "https://www.cremedelacreme.cz/res/crc-487214882/pages/images/1982x1200crop/24500-j1-bitmap.jpg",
   "alt": "Crème de la Crème",
   "page": "https://www.cremedelacreme.cz/cs/",
   "by": "cremedelacreme.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Husova%2C_od_%C5%98et%C4%9Bzov%C3%A9_ke_Karlov%C4%9B.jpg/500px-Husova%2C_od_%C5%98et%C4%9Bzov%C3%A9_ke_Karlov%C4%9B.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Husova street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Husova,_od_%C5%98et%C4%9Bzov%C3%A9_ke_Karlov%C4%9B.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Kafe DAMU": [
  {
   "src": "https://www.praha1.cz/app/uploads/2021/03/2-6-1024x683.jpg",
   "alt": "Kafe DAMU",
   "page": "https://www.praha1.cz/kafe-damu/",
   "by": "praha1.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2021/03/5-6-1024x683.jpg",
   "alt": "Kafe DAMU",
   "page": "https://www.praha1.cz/kafe-damu/",
   "by": "praha1.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2021/03/4-5-1024x683.jpg",
   "alt": "Kafe DAMU",
   "page": "https://www.praha1.cz/kafe-damu/",
   "by": "praha1.cz"
  }
 ],
 "Pork's": [
  {
   "src": "https://www.porks.cz/images/web/a-koleno-c3db9f-1918.webp",
   "alt": "Pork's",
   "page": "https://www.porks.cz/",
   "by": "porks.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Mosteck%C3%A1_in_Prague.jpg/500px-Mosteck%C3%A1_in_Prague.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Mostecká street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Mosteck%C3%A1_in_Prague.jpg",
   "by": "Tiia Monto",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Roesel": [
  {
   "src": "https://www.praha1.cz/app/uploads/2020/11/6-3-1024x694.jpg",
   "alt": "Roesel",
   "page": "https://www.praha1.cz/roesel-beer-food/",
   "by": "praha1.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2020/11/7-4-1024x691.jpg",
   "alt": "Roesel",
   "page": "https://www.praha1.cz/roesel-beer-food/",
   "by": "praha1.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2020/11/3-5-1024x683.jpg",
   "alt": "Roesel",
   "page": "https://www.praha1.cz/roesel-beer-food/",
   "by": "praha1.cz"
  }
 ],
 "Blue Light": [
  {
   "src": "https://bluelightbar.cz/wp-content/uploads/2016/04/01-HEINEKEN_08-2012_-_0015-640x640.jpg",
   "alt": "Blue Light",
   "page": "https://bluelightbar.cz/",
   "by": "bluelightbar.cz"
  },
  {
   "src": "https://bluelightbar.cz/wp-content/uploads/2016/04/02-HEINEKEN_08-2012_-_0027-640x640.jpg",
   "alt": "Blue Light",
   "page": "https://bluelightbar.cz/",
   "by": "bluelightbar.cz"
  },
  {
   "src": "https://bluelightbar.cz/wp-content/uploads/2016/04/foto-04-big-640x640.jpg",
   "alt": "Blue Light",
   "page": "https://bluelightbar.cz/",
   "by": "bluelightbar.cz"
  }
 ],
 "U Kocoura": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_orla%2C_U_kocoura_%28Mal%C3%A1_Strana%29%2C_Praha_1%2C_Nerudova_2%2C_Mal%C3%A1_Strana.JPG/500px-M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_orla%2C_U_kocoura_%28Mal%C3%A1_Strana%29%2C_Praha_1%2C_Nerudova_2%2C_Mal%C3%A1_Strana.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "U Kocoura",
   "page": "https://commons.wikimedia.org/wiki/File:M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_orla,_U_kocoura_(Mal%C3%A1_Strana),_Praha_1,_Nerudova_2,_Mal%C3%A1_Strana.JPG",
   "by": "Michal Kmínek",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Nerudova%2C_od_Z%C3%A1meck%C3%A9.jpg/500px-Nerudova%2C_od_Z%C3%A1meck%C3%A9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Nerudova street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Nerudova,_od_Z%C3%A1meck%C3%A9.jpg",
   "by": "cs:ŠJů",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Vegan's Prague": [
  {
   "src": "https://cdn-media.choiceqr.com/prod-eat-vegansprague/bbadeiG-SDeCjHo-DegqHKO.webp",
   "alt": "Vegan's Prague",
   "page": "https://vegansprague.cz/menu",
   "by": "vegansprague.cz"
  }
 ],
 "Lžička café": [
  {
   "src": "https://www.praha1.cz/app/uploads/2023/10/kafe.jpg",
   "alt": "Lžička café",
   "page": "https://www.praha1.cz/lzicka-cafe-se-zabydlelo-na-male-strane/",
   "by": "praha1.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2023/10/lzicka-cafe-768x1024.jpg",
   "alt": "Lžička café",
   "page": "https://www.praha1.cz/lzicka-cafe-se-zabydlelo-na-male-strane/",
   "by": "praha1.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Tr%C5%BEi%C5%A1t%C4%9B%2C_ke_Karmelitsk%C3%A9.jpg/500px-Tr%C5%BEi%C5%A1t%C4%9B%2C_ke_Karmelitsk%C3%A9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Tržiště street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Tr%C5%BEi%C5%A1t%C4%9B,_ke_Karmelitsk%C3%A9.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Café de Taxis": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/2018-08-17_CZ_Praha_01%2C_Letensk%C3%A1_%2850232530821%29.jpg/500px-2018-08-17_CZ_Praha_01%2C_Letensk%C3%A1_%2850232530821%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Letenská street outside",
   "page": "https://commons.wikimedia.org/wiki/File:2018-08-17_CZ_Praha_01,_Letensk%C3%A1_(50232530821).jpg",
   "by": "Paul Korecky",
   "license": "CC BY-SA 2.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/2018-08-17_CZ_Praha_01%2C_Letensk%C3%A1_%2850232751182%29.jpg/500px-2018-08-17_CZ_Praha_01%2C_Letensk%C3%A1_%2850232751182%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Letenská street outside",
   "page": "https://commons.wikimedia.org/wiki/File:2018-08-17_CZ_Praha_01,_Letensk%C3%A1_(50232751182).jpg",
   "by": "Paul Korecky",
   "license": "CC BY-SA 2.0"
  }
 ],
 "Krištof Kintera's miniature buildings": [
  {
   "src": "https://www.kunsthallepraha.org/files/responsive/360/0/r5a9673-web.jpg",
   "alt": "Krištof Kintera's miniature buildings",
   "page": "https://www.kunsthallepraha.org/en/events/kristof-kintera-building-sculptures-and-girl-with-a-dove",
   "by": "kunsthallepraha.org"
  },
  {
   "src": "https://www.kunsthallepraha.org/files/responsive/360/0/r5a9647-web.jpg",
   "alt": "Krištof Kintera's miniature buildings",
   "page": "https://www.kunsthallepraha.org/en/events/kristof-kintera-building-sculptures-and-girl-with-a-dove",
   "by": "kunsthallepraha.org"
  },
  {
   "src": "https://www.kunsthallepraha.org/files/dsc-3020-web.png",
   "alt": "Krištof Kintera's miniature buildings",
   "page": "https://www.kunsthallepraha.org/en/events/kristof-kintera-building-sculptures-and-girl-with-a-dove",
   "by": "kunsthallepraha.org"
  }
 ],
 "St. Martin": [
  {
   "src": "https://www.stmartin.cz/images/intro1.jpg",
   "alt": "St. Martin",
   "page": "https://www.stmartin.cz/",
   "by": "stmartin.cz"
  },
  {
   "src": "https://www.stmartin.cz/images/intro2.jpeg",
   "alt": "St. Martin",
   "page": "https://www.stmartin.cz/",
   "by": "stmartin.cz"
  },
  {
   "src": "https://www.stmartin.cz/photos/stmartin/20180219_125403-01.jpeg",
   "alt": "St. Martin",
   "page": "https://www.stmartin.cz/",
   "by": "stmartin.cz"
  }
 ],
 "Palace Gardens below the castle": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Ledebursk%C3%A1_zahrada%2C_Praha_%2804%29.jpg/500px-Ledebursk%C3%A1_zahrada%2C_Praha_%2804%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Palace Gardens below the castle",
   "page": "https://commons.wikimedia.org/wiki/File:Ledebursk%C3%A1_zahrada,_Praha_(04).jpg",
   "by": "Jana Sekyrová",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Ledebursk%C3%A1_zahrada%2C_Praha_%2806%29.jpg/500px-Ledebursk%C3%A1_zahrada%2C_Praha_%2806%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Palace Gardens below the castle",
   "page": "https://commons.wikimedia.org/wiki/File:Ledebursk%C3%A1_zahrada,_Praha_(06).jpg",
   "by": "Jana Sekyrová",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Praha_Mala_Strana_Palacove_zahrady.jpg/500px-Praha_Mala_Strana_Palacove_zahrady.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Palace Gardens below the castle",
   "page": "https://commons.wikimedia.org/wiki/File:Praha_Mala_Strana_Palacove_zahrady.jpg",
   "by": "JiriMatejicek",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Planeta Žižkov": [
  {
   "src": "https://planetazizkov.cz/wp-content/uploads/2019/04/hospoda.jpg",
   "alt": "Planeta Žižkov",
   "page": "https://planetazizkov.cz/",
   "by": "planetazizkov.cz"
  },
  {
   "src": "https://planetazizkov.cz/wp-content/uploads/2019/04/stoly2.jpg",
   "alt": "Planeta Žižkov",
   "page": "https://planetazizkov.cz/",
   "by": "planetazizkov.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Tachovsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD%2C_Praha_3%2C_2024.jpg/500px-Tachovsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD%2C_Praha_3%2C_2024.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The square outside",
   "page": "https://commons.wikimedia.org/wiki/File:Tachovsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD,_Praha_3,_2024.jpg",
   "by": "Lopatalopez",
   "license": "CC0"
  }
 ],
 "Café Pavlač": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/12/10165321/473573019_10171225527635422_6549317566147393160_n.jpg",
   "alt": "Café Pavlač",
   "page": "https://prague.eu/cs/objevujte/cafe-pavlac/",
   "by": "prague.eu"
  },
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/12/10165443/501760276_18409851736097806_4786611242181694998_n.jpg",
   "alt": "Café Pavlač",
   "page": "https://prague.eu/cs/objevujte/cafe-pavlac/",
   "by": "prague.eu"
  }
 ],
 "U Vystřelenýho oka": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/U_vyst%C5%99elen%C3%BDho_oka%2C_reli%C3%A9f_husity_na_kole_a_tanku.jpg/500px-U_vyst%C5%99elen%C3%BDho_oka%2C_reli%C3%A9f_husity_na_kole_a_tanku.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "U Vystřelenýho oka",
   "page": "https://commons.wikimedia.org/wiki/File:U_vyst%C5%99elen%C3%BDho_oka,_reli%C3%A9f_husity_na_kole_a_tanku.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/U_vyst%C5%99elen%C3%BDho_oka%2C_z_cyklostezky.jpg/500px-U_vyst%C5%99elen%C3%BDho_oka%2C_z_cyklostezky.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "U Vystřelenýho oka",
   "page": "https://commons.wikimedia.org/wiki/File:U_vyst%C5%99elen%C3%BDho_oka,_z_cyklostezky.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Automat Matuška, Dejvice": [
  {
   "src": "https://cdn.kudyznudy.cz/files/83/833cafac-8c34-4369-ac8f-9ed562fde0d6.jpg?v=20261011153141",
   "alt": "Automat Matuška, Dejvice",
   "page": "https://www.kudyznudy.cz/aktivity/automat-matuska-v-dejvicich",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/11/118222a5-6b65-4230-aad2-b468cdfc20b5.webp?v=20261011153141",
   "alt": "Automat Matuška, Dejvice",
   "page": "https://www.kudyznudy.cz/aktivity/automat-matuska-v-dejvicich",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/a0/a0506f1d-b987-4110-b7e0-d18f4839469d.webp?v=20261011153141",
   "alt": "Automat Matuška, Dejvice",
   "page": "https://www.kudyznudy.cz/aktivity/automat-matuska-v-dejvicich",
   "by": "kudyznudy.cz"
  }
 ],
 "Automat Matuška, Jiřího z Poděbrad": [
  {
   "src": "https://cdn.kudyznudy.cz/files/16/16507fbe-0e4a-41a3-a609-155341eba0b3.jpg?v=20261025232500",
   "alt": "Automat Matuška, Jiřího z Poděbrad",
   "page": "https://www.kudyznudy.cz/aktivity/automat-matuska-ii-namesti-jiriho-z-podebrad",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/5a/5a10ca87-212b-441e-af75-8ea99d5e00a7.webp?v=20261025232500",
   "alt": "Automat Matuška, Jiřího z Poděbrad",
   "page": "https://www.kudyznudy.cz/aktivity/automat-matuska-ii-namesti-jiriho-z-podebrad",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/21/21839a57-efa9-49d7-af6a-5fe900024a72.webp?v=20261025232500",
   "alt": "Automat Matuška, Jiřího z Poděbrad",
   "page": "https://www.kudyznudy.cz/aktivity/automat-matuska-ii-namesti-jiriho-z-podebrad",
   "by": "kudyznudy.cz"
  }
 ],
 "Stará škola": [
  {
   "src": "https://www.elpida.cz/build/img/kavarna1.jpg",
   "alt": "Stará škola",
   "page": "https://www.elpida.cz/en/kavarna",
   "by": "elpida.cz"
  },
  {
   "src": "https://www.elpida.cz/build/img/kavarna2.jpg",
   "alt": "Stará škola",
   "page": "https://www.elpida.cz/en/kavarna",
   "by": "elpida.cz"
  },
  {
   "src": "https://www.elpida.cz/build/img/kavarna4.jpg",
   "alt": "Stará škola",
   "page": "https://www.elpida.cz/en/kavarna",
   "by": "elpida.cz"
  }
 ],
 "Bell #9801": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Zvon_9801_Smichovska_Naplavka_Praha.jpg/500px-Zvon_9801_Smichovska_Naplavka_Praha.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Bell #9801",
   "page": "https://commons.wikimedia.org/wiki/File:Zvon_9801_Smichovska_Naplavka_Praha.jpg",
   "by": "Mojmir Churavy",
   "license": "CC0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Opustena_Obydli_Smichovska_Naplavka_A.jpg/500px-Opustena_Obydli_Smichovska_Naplavka_A.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Bell #9801",
   "page": "https://commons.wikimedia.org/wiki/File:Opustena_Obydli_Smichovska_Naplavka_A.jpg",
   "by": "Mojmir Churavy",
   "license": "CC0"
  }
 ],
 "Krčma, Kaprova": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Praha%2C_Kaprova_03.jpg/500px-Praha%2C_Kaprova_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kaprova street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Kaprova_03.jpg",
   "by": "Daniel Baránek",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Star%C3%A9_M%C4%9Bsto%2C_Kaprova_6.jpg/500px-Star%C3%A9_M%C4%9Bsto%2C_Kaprova_6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kaprova street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Star%C3%A9_M%C4%9Bsto,_Kaprova_6.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Bistro Quido": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Star%C3%A9_M%C4%9Bsto%2C_Valentinsk%C3%A1_5_a_7.jpg/500px-Star%C3%A9_M%C4%9Bsto%2C_Valentinsk%C3%A1_5_a_7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Valentinská street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Star%C3%A9_M%C4%9Bsto,_Valentinsk%C3%A1_5_a_7.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Star%C3%A9_M%C4%9Bsto%2C_Valentinsk%C3%A1_3%2C_U_T%C5%99%C3%AD_Turk%C5%AF.jpg/500px-Star%C3%A9_M%C4%9Bsto%2C_Valentinsk%C3%A1_3%2C_U_T%C5%99%C3%AD_Turk%C5%AF.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Valentinská street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Star%C3%A9_M%C4%9Bsto,_Valentinsk%C3%A1_3,_U_T%C5%99%C3%AD_Turk%C5%AF.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Vikárka Cafeteria": [
  {
   "src": "https://vikarkarestaurant.cz/__l5e/assets-v1/a098d897-f71e-4be5-9567-0ff3a912ee07/vikarka-63.webp",
   "alt": "Vikárka Cafeteria",
   "page": "https://vikarkarestaurant.cz",
   "by": "vikarkarestaurant.cz"
  },
  {
   "src": "https://vikarkarestaurant.cz/__l5e/assets-v1/6fa17a19-adc0-43a6-bc8c-f6abf371f49a/interior-2.jpg",
   "alt": "Vikárka Cafeteria",
   "page": "https://vikarkarestaurant.cz",
   "by": "vikarkarestaurant.cz"
  },
  {
   "src": "https://vikarkarestaurant.cz/__l5e/assets-v1/c1a1d537-f6d3-484a-84f1-a507cfb1d8b6/vikarka-43.webp",
   "alt": "Vikárka Cafeteria",
   "page": "https://vikarkarestaurant.cz",
   "by": "vikarkarestaurant.cz"
  }
 ],
 "Illusion Art Museum": [
  {
   "src": "https://iamprague.eu/wp-content/uploads/2026/09/IAM-tesla-portrait-anamorphic-electronics-installation.jpg",
   "alt": "Illusion Art Museum",
   "page": "https://iamprague.eu",
   "by": "iamprague.eu"
  },
  {
   "src": "https://iamprague.eu/wp-content/uploads/2026/09/IAM-giant-blue-chair-size-illusion.jpg",
   "alt": "Illusion Art Museum",
   "page": "https://iamprague.eu",
   "by": "iamprague.eu"
  },
  {
   "src": "https://iamprague.eu/wp-content/uploads/2026/09/IAM-grand-piano-face-sculpture-gallery-visitors.jpg",
   "alt": "Illusion Art Museum",
   "page": "https://iamprague.eu",
   "by": "iamprague.eu"
  }
 ],
 "Václav Havel portrait": [
  {
   "src": "https://cdn.kudyznudy.cz/files/2d/2d981beb-5c82-4085-ab05-b23e39071a25.jpg?v=20261020100548",
   "alt": "Václav Havel portrait",
   "page": "https://www.kudyznudy.cz/aktivity/portret-vaclava-havla-na-prazskem-letisti",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/1d/1d7b150a-2b91-44dc-bc41-ce868623f1a8.webp?v=20261020100548",
   "alt": "Václav Havel portrait",
   "page": "https://www.kudyznudy.cz/aktivity/portret-vaclava-havla-na-prazskem-letisti",
   "by": "kudyznudy.cz"
  }
 ],
 "Marina Vltava": [
  {
   "src": "https://www.marinavltava.cz/images/banners/home.jpg",
   "alt": "Marina Vltava",
   "page": "https://www.marinavltava.cz/",
   "by": "marinavltava.cz"
  },
  {
   "src": "https://www.marinavltava.cz/images/headers/new_9.jpg",
   "alt": "Marina Vltava",
   "page": "https://www.marinavltava.cz/",
   "by": "marinavltava.cz"
  },
  {
   "src": "https://be.lobkowicz.cz/storage/702562/conversions/01KT176Y3H6J994JKFZSDSWZD8-3840.webp",
   "alt": "Marina Vltava",
   "page": "https://www.lobkowicz.cz/en/venue-hire/host-an-event-at-marina-vltava",
   "by": "lobkowicz.cz"
  }
 ],
 "Former riverside bistro under Čechův Bridge": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/20190203_CzechBridge_3054_%2847440955291%29.jpg/500px-20190203_CzechBridge_3054_%2847440955291%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The bridge pier where the bistro was",
   "page": "https://commons.wikimedia.org/wiki/File:20190203_CzechBridge_3054_(47440955291).jpg",
   "by": "Ray Swi-hymn from Sijhih-Taipei, Taiwan",
   "license": "CC BY-SA 2.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/20190203_CzechBridge_3047_%2832499109257%29.jpg/500px-20190203_CzechBridge_3047_%2832499109257%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Čechův Bridge and the cruise boats",
   "page": "https://commons.wikimedia.org/wiki/File:20190203_CzechBridge_3047_(32499109257).jpg",
   "by": "Ray Swi-hymn from Sijhih-Taipei, Taiwan",
   "license": "CC BY-SA 2.0"
  }
 ],
 "Fairmont Golden Prague": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Hotel_Fairmont.jpg/500px-Hotel_Fairmont.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Fairmont Golden Prague",
   "page": "https://commons.wikimedia.org/wiki/File:Hotel_Fairmont.jpg",
   "by": "ГП",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Fairmont_Golden_Prague_2025_01.jpg/500px-Fairmont_Golden_Prague_2025_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Fairmont Golden Prague",
   "page": "https://commons.wikimedia.org/wiki/File:Fairmont_Golden_Prague_2025_01.jpg",
   "by": "Helena Melezínková",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Fairmont_Golden_Prague_2025_09.jpg/500px-Fairmont_Golden_Prague_2025_09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Fairmont Golden Prague",
   "page": "https://commons.wikimedia.org/wiki/File:Fairmont_Golden_Prague_2025_09.jpg",
   "by": "Helena Melezínková",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Cannabis souvenir shops": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/13-10-05-praha-50mm-RalfR-18.jpg/500px-13-10-05-praha-50mm-RalfR-18.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Karlova street, not a specific shop",
   "page": "https://commons.wikimedia.org/wiki/File:13-10-05-praha-50mm-RalfR-18.jpg",
   "by": "Ralf Roletschek",
   "license": "GFDL 1.2"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/CZE_Prague%2C_Karlova_001.jpg/500px-CZE_Prague%2C_Karlova_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Karlova street, not a specific shop",
   "page": "https://commons.wikimedia.org/wiki/File:CZE_Prague,_Karlova_001.jpg",
   "by": "-wuppertaler",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Photo-menu food by Colloredo-Mansfeld Palace": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/20190203_OldTown%40Praha_2981_%2840474981483%29.jpg/500px-20190203_OldTown%40Praha_2981_%2840474981483%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Karlova street nearby",
   "page": "https://commons.wikimedia.org/wiki/File:20190203_OldTown@Praha_2981_(40474981483).jpg",
   "by": "Ray Swi-hymn from Sijhih-Taipei, Taiwan",
   "license": "CC BY-SA 2.0"
  }
 ],
 "Lucerna Passage and the upside-down horse": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Die_Passage_des_Pal%C3%A1c_Lucerna_mit_der_Statue_%E2%80%9EK%C5%AF%C5%88%E2%80%9C_%28Das_Pferd%29_von_David_%C4%8Cern%C3%BD_08.jpg/500px-Die_Passage_des_Pal%C3%A1c_Lucerna_mit_der_Statue_%E2%80%9EK%C5%AF%C5%88%E2%80%9C_%28Das_Pferd%29_von_David_%C4%8Cern%C3%BD_08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Lucerna Passage and the upside-down horse",
   "page": "https://commons.wikimedia.org/wiki/File:Die_Passage_des_Pal%C3%A1c_Lucerna_mit_der_Statue_%E2%80%9EK%C5%AF%C5%88%E2%80%9C_(Das_Pferd)_von_David_%C4%8Cern%C3%BD_08.jpg",
   "by": "JensKunstfreund",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Die_Passage_des_Pal%C3%A1c_Lucerna_mit_der_Statue_%E2%80%9EK%C5%AF%C5%88%E2%80%9C_%28Das_Pferd%29_von_David_%C4%8Cern%C3%BD_01.jpg/500px-Die_Passage_des_Pal%C3%A1c_Lucerna_mit_der_Statue_%E2%80%9EK%C5%AF%C5%88%E2%80%9C_%28Das_Pferd%29_von_David_%C4%8Cern%C3%BD_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Lucerna Passage and the upside-down horse",
   "page": "https://commons.wikimedia.org/wiki/File:Die_Passage_des_Pal%C3%A1c_Lucerna_mit_der_Statue_%E2%80%9EK%C5%AF%C5%88%E2%80%9C_(Das_Pferd)_von_David_%C4%8Cern%C3%BD_01.jpg",
   "by": "JensKunstfreund",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Pas%C3%A1%C5%BE_Lucerna%2C_k%C3%BA%C5%88%2C_k_Vodi%C4%8Dkov%C4%9B.jpg/500px-Pas%C3%A1%C5%BE_Lucerna%2C_k%C3%BA%C5%88%2C_k_Vodi%C4%8Dkov%C4%9B.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Lucerna Passage and the upside-down horse",
   "page": "https://commons.wikimedia.org/wiki/File:Pas%C3%A1%C5%BE_Lucerna,_k%C3%BA%C5%88,_k_Vodi%C4%8Dkov%C4%9B.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Dhaba Beas, Lucerna": [
  {
   "src": "https://dhababeas.cz/img/home-about-img.jpg",
   "alt": "Dhaba Beas (may be another branch)",
   "page": "https://dhababeas.cz/",
   "by": "dhababeas.cz"
  },
  {
   "src": "https://dhababeas.cz/img/home-kitchen-img2.jpg",
   "alt": "Dhaba Beas, Lucerna",
   "page": "https://dhababeas.cz/",
   "by": "dhababeas.cz"
  },
  {
   "src": "https://dhababeas.cz/img/home-hero-bg.jpg",
   "alt": "Dhaba Beas, Lucerna",
   "page": "https://dhababeas.cz/",
   "by": "dhababeas.cz"
  }
 ],
 "Ovocný Světozor": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Tesla_Radio_vitrage_20250426_113022.jpg/500px-Tesla_Radio_vitrage_20250426_113022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The Světozor passage",
   "page": "https://commons.wikimedia.org/wiki/File:Tesla_Radio_vitrage_20250426_113022.jpg",
   "by": "VANOCE2022",
   "license": "CC0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Tesla_Radio_vitrage_20250426_112118.jpg/500px-Tesla_Radio_vitrage_20250426_112118.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The Světozor passage",
   "page": "https://commons.wikimedia.org/wiki/File:Tesla_Radio_vitrage_20250426_112118.jpg",
   "by": "VANOCE2022",
   "license": "CC0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Pas%C3%A1%C5%BE_Sv%C4%9Btozor.jpg/500px-Pas%C3%A1%C5%BE_Sv%C4%9Btozor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The Světozor passage in the evening",
   "page": "https://commons.wikimedia.org/wiki/File:Pas%C3%A1%C5%BE_Sv%C4%9Btozor.jpg",
   "by": "ŠJů (cs:ŠJů)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Old bridge inside Můstek metro": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Renovace_Mustek_20251110_160549.jpg/500px-Renovace_Mustek_20251110_160549.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Inside Můstek station",
   "page": "https://commons.wikimedia.org/wiki/File:Renovace_Mustek_20251110_160549.jpg",
   "by": "GdyniaPL2025@GdyniaPL2025",
   "license": "CC0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/M%C5%AFstek_metro_entrance.jpg/500px-M%C5%AFstek_metro_entrance.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Můstek station entrance",
   "page": "https://commons.wikimedia.org/wiki/File:M%C5%AFstek_metro_entrance.jpg",
   "by": "Luketeam5",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Where the Czech anthem was written": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Praha%2C_N%C3%A1m%C4%9Bst%C3%AD_Republiky_-_obchodn%C3%AD_centrum_Palladium.jpg/500px-Praha%2C_N%C3%A1m%C4%9Bst%C3%AD_Republiky_-_obchodn%C3%AD_centrum_Palladium.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The Palladium shopping centre",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_N%C3%A1m%C4%9Bst%C3%AD_Republiky_-_obchodn%C3%AD_centrum_Palladium.jpg",
   "by": "Stanislav Dusík",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Paladium_mall_-_panoramio.jpg/500px-Paladium_mall_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The Palladium shopping centre",
   "page": "https://commons.wikimedia.org/wiki/File:Paladium_mall_-_panoramio.jpg",
   "by": "ekeidar",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Powder Gate": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Praha_-_Pra%C5%A1n%C3%A1_br%C3%A1na_%281%29.jpg/500px-Praha_-_Pra%C5%A1n%C3%A1_br%C3%A1na_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Powder Gate",
   "page": "https://commons.wikimedia.org/wiki/File:Praha_-_Pra%C5%A1n%C3%A1_br%C3%A1na_(1).jpg",
   "by": "Fred Romero from Paris, France",
   "license": "CC BY 2.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Pra%C5%A1n%C3%A1_br%C3%A1na_-_sm%C4%9Br_Celetn%C3%A1.jpg/500px-Pra%C5%A1n%C3%A1_br%C3%A1na_-_sm%C4%9Br_Celetn%C3%A1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "View from the tower",
   "page": "https://commons.wikimedia.org/wiki/File:Pra%C5%A1n%C3%A1_br%C3%A1na_-_sm%C4%9Br_Celetn%C3%A1.jpg",
   "by": "Lopatalopez",
   "license": "CC0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Pra%C5%A1n%C3%A1_br%C3%A1na_interi%C3%A9r.1_%282024%29.jpg/500px-Pra%C5%A1n%C3%A1_br%C3%A1na_interi%C3%A9r.1_%282024%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Inside the tower",
   "page": "https://commons.wikimedia.org/wiki/File:Pra%C5%A1n%C3%A1_br%C3%A1na_interi%C3%A9r.1_(2024).jpg",
   "by": "Lopatalopez",
   "license": "CC0"
  }
 ],
 "27 crosses on Old Town Square": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Starom%C4%9Bstsk%C3%A1_radnice%2C_pam%C4%9Btn%C3%AD_deska_-_27_mu%C4%8Dedln%C3%ADk%C5%AF.jpg/500px-Starom%C4%9Bstsk%C3%A1_radnice%2C_pam%C4%9Btn%C3%AD_deska_-_27_mu%C4%8Dedln%C3%ADk%C5%AF.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Memorial plaque to the 27 men",
   "page": "https://commons.wikimedia.org/wiki/File:Starom%C4%9Bstsk%C3%A1_radnice,_pam%C4%9Btn%C3%AD_deska_-_27_mu%C4%8Dedln%C3%ADk%C5%AF.jpg",
   "by": "ŠJů",
   "license": "CC BY 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Old_Town%2C_110_00_Prague-Prague_1%2C_Czech_Republic_-_panoramio_-_Michal_Gorski_%281%29.jpg/500px-Old_Town%2C_110_00_Prague-Prague_1%2C_Czech_Republic_-_panoramio_-_Michal_Gorski_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Old Town Square",
   "page": "https://commons.wikimedia.org/wiki/File:Old_Town,_110_00_Prague-Prague_1,_Czech_Republic_-_panoramio_-_Michal_Gorski_(1).jpg",
   "by": "Michal Gorski",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Kepler's house passage": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Karlova_str_No4%2C_Prague_Old_Town.jpg/500px-Karlova_str_No4%2C_Prague_Old_Town.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kepler's house passage",
   "page": "https://commons.wikimedia.org/wiki/File:Karlova_str_No4,_Prague_Old_Town.jpg",
   "by": "Czech Wikipedia user Packa",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Keplers_House_Prague.jpg/500px-Keplers_House_Prague.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kepler's house passage",
   "page": "https://commons.wikimedia.org/wiki/File:Keplers_House_Prague.jpg",
   "by": "H. Raab (User:Vesta)",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Judith Bridge stones and the wine column": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Lampar_Krizovnicke_Namesti_Praha_2023_A.jpg/500px-Lampar_Krizovnicke_Namesti_Praha_2023_A.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The square before Charles Bridge",
   "page": "https://commons.wikimedia.org/wiki/File:Lampar_Krizovnicke_Namesti_Praha_2023_A.jpg",
   "by": "Mojmir Churavy",
   "license": "CC0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Les_faux_tacots_touristiques_-_Fale%C5%A1n%C3%A9_star%C3%A9_turistick%C3%A9_vozy.jpg/500px-Les_faux_tacots_touristiques_-_Fale%C5%A1n%C3%A9_star%C3%A9_turistick%C3%A9_vozy.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The square before Charles Bridge",
   "page": "https://commons.wikimedia.org/wiki/File:Les_faux_tacots_touristiques_-_Fale%C5%A1n%C3%A9_star%C3%A9_turistick%C3%A9_vozy.jpg",
   "by": "Valentin F.R.",
   "license": "CC0"
  }
 ],
 "The Fish House (Scout Institute)": [
  {
   "src": "https://snappycdn.net/cms/rctXsz4HVkwWVncvgkUXqnUlMk61m-KxztR1PubCte8/fit/800/99999/no/0/aHR0cHM6Ly9zMy5ldS1jZW50cmFsLTEuYW1hem9uYXdzLmNvbS9hcGkuY29udGVtYmVyLm1hbmdvd2ViLmN6L3NrYXV0c2t5aW5zdGl0dXQvMDU5MDY4YTctOWNjMy00M2VhLTk5MTQtZTdhMzBhZjM5NzBiLmpwZWc.jpg",
   "alt": "The Fish House (Scout Institute)",
   "page": "https://www.skautskyinstitut.cz/skautsky-institut-v-rybarne",
   "by": "skautskyinstitut.cz"
  },
  {
   "src": "https://snappycdn.net/cms/qV6ljgcQ0UWSlyObf6LF4X-_qtBVyg3W4KzHq54CQZ0/fit/800/99999/no/0/aHR0cHM6Ly9zMy5ldS1jZW50cmFsLTEuYW1hem9uYXdzLmNvbS9hcGkuY29udGVtYmVyLm1hbmdvd2ViLmN6L3NrYXV0c2t5aW5zdGl0dXQvYWY1OGRiZTQtZjJkMS00MzhkLWE1YTctZDZhMjI2MjUzMDgwLmpwZWc.jpg",
   "alt": "The Fish House (Scout Institute)",
   "page": "https://www.skautskyinstitut.cz/skautsky-institut-v-rybarne",
   "by": "skautskyinstitut.cz"
  },
  {
   "src": "https://snappycdn.net/cms/98AWpdPSgyLcYO8Z1aRszZ5vf2zEJAFUANF2eRT-vV8/fit/800/99999/no/0/aHR0cHM6Ly9zMy5ldS1jZW50cmFsLTEuYW1hem9uYXdzLmNvbS9hcGkuY29udGVtYmVyLm1hbmdvd2ViLmN6L3NrYXV0c2t5aW5zdGl0dXQvMGNmMTdmNDktN2NhOS00YmRkLTgwYjAtOWFjMjljZjYwZGVlLmpwZWc.jpg",
   "alt": "The Fish House (Scout Institute)",
   "page": "https://www.skautskyinstitut.cz/skautsky-institut-v-rybarne",
   "by": "skautskyinstitut.cz"
  }
 ],
 "Alfa Prague exchange": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Links_Gemeinde-_oder_Repr%C3%A4sentationshaus_-_Konzerthalle_%28Obecn%C3%AD_d%C5%AFm%29_mit_franz%C3%B6sisches_Restaurant_Francouzsk%C3%A1_Restaurace%2C_rechts_Hotel_%22King%60s_Court%22%2C_Praha%2C_Prague%2C_Prag_-_panoramio.jpg/500px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Náměstí Republiky, the square outside",
   "page": "https://commons.wikimedia.org/wiki/File:Links_Gemeinde-_oder_Repr%C3%A4sentationshaus_-_Konzerthalle_(Obecn%C3%AD_d%C5%AFm)_mit_franz%C3%B6sisches_Restaurant_Francouzsk%C3%A1_Restaurace,_rechts_Hotel_%22King%60s_Court%22,_Praha,_Prague,_Prag_-_panoramio.jpg",
   "by": "Besenbinder",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Exchange 8": [
  {
   "src": "https://www.exchange8.cz/assets/images/gallery2.jpg",
   "alt": "Exchange 8",
   "page": "https://www.exchange8.cz/",
   "by": "exchange8.cz"
  },
  {
   "src": "https://www.exchange8.cz/assets/images/gallery1.jpg",
   "alt": "Exchange 8",
   "page": "https://www.exchange8.cz/",
   "by": "exchange8.cz"
  }
 ],
 "Cash machines in the centre": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Praga%2C_V%C3%A1clavsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_panoramio_%2826%29.jpg/500px-Praga%2C_V%C3%A1clavsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_panoramio_%2826%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Wenceslas Square",
   "page": "https://commons.wikimedia.org/wiki/File:Praga,_V%C3%A1clavsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_panoramio_(26).jpg",
   "by": "Nelson Pérez",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Street money changers": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Praha%2C_V%C3%A1clavsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_panoramio_%2828%29.jpg/500px-Praha%2C_V%C3%A1clavsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_panoramio_%2828%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Wenceslas Square",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_V%C3%A1clavsk%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_-_panoramio_(28).jpg",
   "by": "Nelson Pérez",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Christmas market on Old Town Square": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/J37_313_Altst%C3%A4dter_Ring%2C_Weihnachtsmarkt.jpg/500px-J37_313_Altst%C3%A4dter_Ring%2C_Weihnachtsmarkt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Christmas market on Old Town Square",
   "page": "https://commons.wikimedia.org/wiki/File:J37_313_Altst%C3%A4dter_Ring,_Weihnachtsmarkt.jpg",
   "by": "Falk2",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Christmas_Market_-_Flickr_-_Photographing_Travis.jpg/500px-Christmas_Market_-_Flickr_-_Photographing_Travis.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Christmas market on Old Town Square",
   "page": "https://commons.wikimedia.org/wiki/File:Christmas_Market_-_Flickr_-_Photographing_Travis.jpg",
   "by": "Travis Wise from Bay Area, California, United",
   "license": "CC BY 2.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Christmas_in_Prague%27s_Old_Town_Square.jpg/500px-Christmas_in_Prague%27s_Old_Town_Square.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Christmas market on Old Town Square",
   "page": "https://commons.wikimedia.org/wiki/File:Christmas_in_Prague%27s_Old_Town_Square.jpg",
   "by": "Lgerzsenyi at en.wikipedia",
   "license": "Public domain"
  }
 ],
 "Folimanka ice rink": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Folimanka_%281%29.jpg/500px-Folimanka_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Folimanka park and the Nusle bridge, outside the skating season",
   "page": "https://commons.wikimedia.org/wiki/File:Folimanka_(1).jpg",
   "by": "Chmee2",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Nuselsk%C3%A9_%C3%BAdol%C3%AD_z_Bastion%C5%AF_1.jpg/500px-Nuselsk%C3%A9_%C3%BAdol%C3%AD_z_Bastion%C5%AF_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The Nusle bridge above the park",
   "page": "https://commons.wikimedia.org/wiki/File:Nuselsk%C3%A9_%C3%BAdol%C3%AD_z_Bastion%C5%AF_1.jpg",
   "by": "VitVit",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Čep & Pec": [
  {
   "src": "https://cepapec.cz/wp-content/uploads/2024/03/NEF7732.jpg",
   "alt": "Čep & Pec",
   "page": "https://cepapec.cz/",
   "by": "cepapec.cz"
  },
  {
   "src": "https://cepapec.cz/wp-content/uploads/2023/12/NEF3950W-e1705943852389.jpg",
   "alt": "Čep & Pec",
   "page": "https://cepapec.cz/",
   "by": "cepapec.cz"
  }
 ],
 "Pivní Přístav": [
  {
   "src": "https://www.pivnipristav.cz/wp-content/gallery/galerie/IMG_2211.jpg",
   "alt": "Pivní Přístav",
   "page": "https://www.pivnipristav.cz/",
   "by": "pivnipristav.cz"
  },
  {
   "src": "https://www.pivnipristav.cz/wp-content/gallery/galerie/IMG_2207.jpg",
   "alt": "Pivní Přístav",
   "page": "https://www.pivnipristav.cz/",
   "by": "pivnipristav.cz"
  },
  {
   "src": "https://www.pivnipristav.cz/wp-content/uploads/2019/03/pivo.jpg",
   "alt": "Pivní Přístav",
   "page": "https://www.pivnipristav.cz/",
   "by": "pivnipristav.cz"
  }
 ],
 "Railway bridge walkway": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Praha%2C_V%C3%BDto%C5%88%2C_n%C3%A1plavka.jpg/500px-Praha%2C_V%C3%BDto%C5%88%2C_n%C3%A1plavka.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "The railway bridge from the Výtoň riverbank",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_V%C3%BDto%C5%88,_n%C3%A1plavka.jpg",
   "by": "I would appreciate being notified if you use ",
   "license": "CC BY 3.0"
  }
 ],
 "Smalterie enamel workshop": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/13075533/smaltum5.jpg",
   "alt": "Painted enamel mugs",
   "page": "https://prague.eu/en/objevujte/smaltum/",
   "by": "prague.eu"
  }
 ]
};
