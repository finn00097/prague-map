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
   "src": "https://pub-5fb0b768c80c4d628946428041353d6e.r2.dev/hero_slavo_bar.webp",
   "alt": "Kafe & hrnky",
   "page": "https://kafeahrnky.cz/",
   "by": "kafeahrnky.cz"
  },
  {
   "src": "https://pub-5fb0b768c80c4d628946428041353d6e.r2.dev/hp_s3_prg.webp",
   "alt": "Kafe & hrnky",
   "page": "https://kafeahrnky.cz/",
   "by": "kafeahrnky.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Praha%2C_Kafe_a_hrnky%2C_dvorek_%281%29.jpg/500px-Praha%2C_Kafe_a_hrnky%2C_dvorek_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kafe & hrnky",
   "by": "Palickap",
   "license": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Kafe_a_hrnky,_dvorek_(1).jpg"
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
   "src": "https://cdn.kudyznudy.cz/files/c7/c767b858-26d9-4398-9d01-ef216784ce61.webp?v=20261228142324",
   "alt": "Café Šternberk",
   "page": "https://www.kudyznudy.cz/aktivity/cafe-sternberk-mezi-radky",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/07/11191737/cafe-sternberk-1-1-1024x683.jpg",
   "alt": "Café Šternberk",
   "page": "https://prague.eu/en/objevujte/cafe-sternberk-mezi-radky/",
   "by": "prague.eu"
  },
  {
   "src": "https://imgproxy.cdn.praguecitytourism.city/insecure/rt:fit/w:375/q:90/plain/https://pct-wp-prod.storage.googleapis.com/2024/03/13092019/st2.jpg",
   "alt": "Café Šternberk",
   "page": "https://prague.eu/en/objevujte/cafe-sternberk-mezi-radky/",
   "by": "prague.eu"
  }
 ],
 "Kuchyň": [
  {
   "src": "https://kuchyn.ambi.cz/cf-image?url=https%3A%2F%2Fdata.eu.cntmbr.com%2Fambiente%2Fambiente-prod%2F96e13078-f736-4e16-b84e-80a29e2b8dba.jpeg&width=640&quality=75&format=auto",
   "alt": "Kuchyň",
   "page": "https://kuchyn.ambi.cz/",
   "by": "kuchyn.ambi.cz"
  },
  {
   "src": "https://kuchyn.ambi.cz/cf-image?url=https%3A%2F%2Fdata.eu.cntmbr.com%2Fambiente%2Fambiente-prod%2F8e205345-eafe-43ef-876f-2cb1f8f02517.jpeg&width=640&quality=75&format=auto",
   "alt": "Kuchyň",
   "page": "https://kuchyn.ambi.cz/",
   "by": "kuchyn.ambi.cz"
  },
  {
   "src": "https://kuchyn.ambi.cz/cf-image?url=https%3A%2F%2Fdata.eu.cntmbr.com%2Fambiente%2Fambiente-prod%2F20654b8c-ebca-4fca-9f12-b6948842c27a.jpeg&width=640&quality=75&format=auto",
   "alt": "Kuchyň",
   "page": "https://kuchyn.ambi.cz/",
   "by": "kuchyn.ambi.cz"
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
   "src": "https://theeuropeanbarguide.com/wp-content/uploads/2024/04/IMG_20240328_231012-768x1024.jpg",
   "alt": "Dejvická Nádražka",
   "page": "https://theeuropeanbarguide.com/dejvicka-nadrazka-prague/",
   "by": "theeuropeanbarguide.com"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Praha-Dejvice_stani%C4%8Dn%C3%AD_budova_%28z%C3%A1%C5%99%C3%AD_2024%29.jpg/500px-Praha-Dejvice_stani%C4%8Dn%C3%AD_budova_%28z%C3%A1%C5%99%C3%AD_2024%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Praha-Dejvice station, next to the pub",
   "by": "Vojtasekd",
   "license": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Praha-Dejvice_stani%C4%8Dn%C3%AD_budova_(z%C3%A1%C5%99%C3%AD_2024).jpg"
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
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/10/16095430/chefs.jpg",
   "alt": "420 Restaurant",
   "page": "https://prague.eu/en/objevujte/420/",
   "by": "prague.eu"
  },
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/10/16093843/obchod1-1-1024x683.jpg",
   "alt": "420 Restaurant",
   "page": "https://prague.eu/en/objevujte/420/",
   "by": "prague.eu"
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
   "src": "https://www.stridacka.cz/img/galerie/IMG_3374.jpg",
   "alt": "Střídačka",
   "page": "https://www.stridacka.cz/",
   "by": "stridacka.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/c4/c4a5f67f-0515-4de3-8a11-1b1774c44792.webp?v=20261002071924",
   "alt": "Střídačka",
   "page": "https://www.kudyznudy.cz/aktivity/restaurace-stridacka-na-starem-meste",
   "by": "kudyznudy.cz"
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
   "src": "https://cdn.kudyznudy.cz/files/21/2190d035-4e97-4a7d-bae7-5a02ffdd80a9.webp?v=20261009125113",
   "alt": "Zvon, House at the Stone Bell",
   "page": "https://www.kudyznudy.cz/aktivity/kavarna-u-zvonu-na-staromestskem-namesti-v-praze",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/4b/4bc1d8a2-031d-4895-852a-32674cf6d54a.webp?v=20261009125113",
   "alt": "Zvon, House at the Stone Bell",
   "page": "https://www.kudyznudy.cz/aktivity/kavarna-u-zvonu-na-staromestskem-namesti-v-praze",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://live.staticflickr.com/7165/6661598957_acc5e5996a_b.jpg",
   "alt": "Zvon, House at the Stone Bell",
   "page": "https://www.flickr.com/photos/7776449@N06/6661598957",
   "by": "elPadawan",
   "license": "CC BY-SA 2.0"
  }
 ],
 "Hany Bany": [
  {
   "src": "https://tripaligner.com/cdn/photos/1d/39/b9/1d39b94e-1e77-4d27-9f39-09dbd39be8eb.webp",
   "alt": "Hany Bany",
   "page": "https://tripaligner.com/countries/czechia-21/destinations/praha-1466/places/hany-bany-1114748",
   "by": "tripaligner.com"
  },
  {
   "src": "https://tripaligner.com/cdn/photos/04/9a/54/049a5414-af96-4b14-b064-e086b47a536c.webp",
   "alt": "Hany Bany",
   "page": "https://tripaligner.com/countries/czechia-21/destinations/praha-1466/places/hany-bany-1114748",
   "by": "tripaligner.com"
  },
  {
   "src": "https://media.spinach.guide/v1/p/e713239b8069e36e/2675137421/800.jpg",
   "alt": "Hany Bany",
   "page": "https://spinach.guide/venues/hany-bany-992/",
   "by": "spinach.guide"
  }
 ],
 "Krčma, Kostečná": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oW_A/nO1SBfAluiCodW3vvCXp5aG/1e8f.jpeg?fl=res,800,,3|webp,70",
   "alt": "Krčma, Kostečná",
   "page": "https://www.firmy.cz/detail/13811330-krcma-praha-stare-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oW_A/nO1SBfAluiD9J7z4zCXp5Xu/ae06.jpeg?fl=res,800,,3|webp,70",
   "alt": "Krčma, Kostečná",
   "page": "https://www.firmy.cz/detail/13811330-krcma-praha-stare-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oV_A/nPt0vAiT3tB7uGZUyCBAbCH/0944.jpeg?fl=res,800,,3|webp,70",
   "alt": "Krčma, Kostečná",
   "page": "https://www.firmy.cz/detail/13811330-krcma-praha-stare-mesto.html",
   "by": "firmy.cz"
  }
 ],
 "Crème de la Crème": [
  {
   "src": "https://www.cremedelacreme.cz/res/crc-288860805/pages/images/1982x1200crop/9336-0b-husova-desktop.jpg",
   "alt": "Crème de la Crème",
   "page": "https://www.cremedelacreme.cz/cs/zmrzlinarny/husova",
   "by": "cremedelacreme.cz"
  },
  {
   "src": "https://www.cremedelacreme.cz/res/crc-3559684156/pages/images/1982x1200crop.entropy/9336-sm-ji-7900-sm-vt-top-banner-tablet.jpg",
   "alt": "Crème de la Crème",
   "page": "https://www.cremedelacreme.cz/cs/zmrzlinarny/husova",
   "by": "cremedelacreme.cz"
  },
  {
   "src": "https://www.cremedelacreme.cz/res/crc-281891225/pages/images/929x615crop/9349-b3-90-gf-mg-6726.jpg",
   "alt": "Crème de la Crème",
   "page": "https://www.cremedelacreme.cz/cs/zmrzlinarny/husova",
   "by": "cremedelacreme.cz"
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
   "src": "https://www.porks.cz/images/web/a-mostecka-hero-1918.webp",
   "alt": "Pork's",
   "page": "https://www.porks.cz/cs/mostecka",
   "by": "porks.cz"
  },
  {
   "src": "https://www.porks.cz/images/web/a-mostecka-interier2-z.webp",
   "alt": "Pork's",
   "page": "https://www.porks.cz/cs/mostecka",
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
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2020/11/6-3-1024x694.jpg",
   "alt": "Roesel",
   "page": "https://www.praha1.cz/roesel-beer-food/",
   "by": "praha1.cz"
  }
 ],
 "Blue Light": [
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
  },
  {
   "src": "https://bluelightbar.cz/wp-content/uploads/2016/04/01-HEINEKEN_08-2012_-_0015-640x640.jpg",
   "alt": "Blue Light",
   "page": "https://bluelightbar.cz/",
   "by": "bluelightbar.cz"
  }
 ],
 "U Kocoura": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_G_C/Ix4B84N.jpeg?fl=res,800,,3|webp,70",
   "alt": "U Kocoura",
   "page": "https://www.firmy.cz/detail/13044962-u-kocoura-praha-mala-strana.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_orla%2C_U_kocoura_%28Mal%C3%A1_Strana%29%2C_Praha_1%2C_Nerudova_2%2C_Mal%C3%A1_Strana.JPG/500px-M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_orla%2C_U_kocoura_%28Mal%C3%A1_Strana%29%2C_Praha_1%2C_Nerudova_2%2C_Mal%C3%A1_Strana.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "U Kocoura",
   "page": "https://commons.wikimedia.org/wiki/File:M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_orla,_U_kocoura_(Mal%C3%A1_Strana),_Praha_1,_Nerudova_2,_Mal%C3%A1_Strana.JPG",
   "by": "Michal Kmínek",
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
   "src": "https://d48-a.sdn.cz/d_48/c_img_oY_A/nsLxLojIreywUWC9xpLN/787e.jpeg?fl=res,800,,3|webp,70",
   "alt": "Lžička café",
   "page": "https://www.firmy.cz/detail/13727058-lzicka-cafe-praha-mala-strana.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_og_A/nDJ4VEZEqCs9CyCeTFKUHZr/1b14.jpeg?fl=res,800,,3|webp,70",
   "alt": "Lžička café",
   "page": "https://www.firmy.cz/detail/13727058-lzicka-cafe-praha-mala-strana.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://www.praha1.cz/app/uploads/2023/10/lzicka-cafe-768x1024.jpg",
   "alt": "Lžička café",
   "page": "https://www.praha1.cz/lzicka-cafe-se-zabydlelo-na-male-strane/",
   "by": "praha1.cz"
  }
 ],
 "Café de Taxis": [
  {
   "src": "https://tripaligner.com/cdn/photos/26/19/67/26196736-76fa-42c1-8c02-c76807712870.webp",
   "alt": "Café de Taxis",
   "page": "https://tripaligner.com/countries/czechia-21/destinations/praha-1466/places/cafe-des-taxis-9826648",
   "by": "tripaligner.com"
  },
  {
   "src": "https://tripaligner.com/cdn/photos/59/7b/ff/597bff94-2280-41b8-8059-9ccdddbc041b.webp",
   "alt": "Café de Taxis",
   "page": "https://tripaligner.com/countries/czechia-21/destinations/praha-1466/places/cafe-des-taxis-9826648",
   "by": "tripaligner.com"
  },
  {
   "src": "https://tripaligner.com/cdn/photos/40/59/cd/4059cdcf-a86e-4234-8ac3-1b6d62c6ade9.webp",
   "alt": "Café de Taxis",
   "page": "https://tripaligner.com/countries/czechia-21/destinations/praha-1466/places/cafe-des-taxis-9826648",
   "by": "tripaligner.com"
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
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/02/11122931/Vystrelene-oko_31-1024x683.jpg",
   "alt": "U Vystřelenýho oka",
   "page": "https://prague.eu/en/objevujte/u-vystrelenyho-oka/",
   "by": "prague.eu"
  },
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2025/02/26134311/491629134_1246378027494115_3212836258840814929_n.jpg",
   "alt": "U Vystřelenýho oka",
   "page": "https://prague.eu/en/objevujte/u-vystrelenyho-oka/",
   "by": "prague.eu"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/83/83aa2f56-ad35-4416-9b68-79d782412ba3.webp?v=20261011062056",
   "alt": "U Vystřelenýho oka",
   "page": "https://www.kudyznudy.cz/aktivity/hospoda-u-vystrelenyho-oka-na-zizkova",
   "by": "kudyznudy.cz"
  }
 ],
 "Automat Matuška, Dejvice": [
  {
   "src": "https://cdn.kudyznudy.cz/files/a0/a0506f1d-b987-4110-b7e0-d18f4839469d.webp?v=20261011153141",
   "alt": "Automat Matuška, Dejvice",
   "page": "https://www.kudyznudy.cz/aktivity/automat-matuska-v-dejvicich",
   "by": "kudyznudy.cz"
  },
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
   "src": "https://d48-a.sdn.cz/d_48/c_img_p8_A/nPVpfd5QLLDhCZlEL3F02PZq/1f2d.jpeg?fl=res,800,,3|webp,70",
   "alt": "Krčma, Kaprova",
   "page": "https://www.firmy.cz/detail/13878475-krcma-kaprova-praha-stare-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oc_A/nO0bgvR9rXuvoHCxbEMe9UG/e325.jpeg?fl=res,800,,3|webp,70",
   "alt": "Krčma, Kaprova",
   "page": "https://www.firmy.cz/detail/13878475-krcma-kaprova-praha-stare-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Praha%2C_Kaprova_03.jpg/500px-Praha%2C_Kaprova_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kaprova street outside",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Kaprova_03.jpg",
   "by": "Daniel Baránek",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Bistro Quido": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oZ_A/nsLxLojIDtIIlHdrDNDnY8/5b83.jpeg?fl=res,800,,3|webp,70",
   "alt": "Bistro Quido",
   "page": "https://www.firmy.cz/detail/12706153-kavarna-a-bistro-quido-praha-stare-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oa_A/kBkJRwehYVnG3F21DaKEHc/69de.jpeg?fl=res,800,,3|webp,70",
   "alt": "Bistro Quido",
   "page": "https://www.firmy.cz/detail/12706153-kavarna-a-bistro-quido-praha-stare-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_G_C/dsgTJk.jpeg?fl=res,800,,3|webp,70",
   "alt": "Bistro Quido",
   "page": "https://www.firmy.cz/detail/12706153-kavarna-a-bistro-quido-praha-stare-mesto.html",
   "by": "firmy.cz"
  }
 ],
 "Vikárka Cafeteria": [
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
  },
  {
   "src": "https://vikarkarestaurant.cz/__l5e/assets-v1/a098d897-f71e-4be5-9567-0ff3a912ee07/vikarka-63.webp",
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
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Hotel_Fairmont.jpg/500px-Hotel_Fairmont.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Fairmont Golden Prague",
   "page": "https://commons.wikimedia.org/wiki/File:Hotel_Fairmont.jpg",
   "by": "ГП",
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
   "src": "https://www.ovocnysvetozor.cz/images/galerie-detail-pobocky/vodickova/Vodickova2.jpg",
   "alt": "Ovocný Světozor",
   "page": "https://www.ovocnysvetozor.cz/",
   "by": "ovocnysvetozor.cz"
  },
  {
   "src": "https://www.ovocnysvetozor.cz/images/galerie-detail-pobocky/vodickova/Vodickova1.jpg",
   "alt": "Ovocný Světozor",
   "page": "https://www.ovocnysvetozor.cz/",
   "by": "ovocnysvetozor.cz"
  },
  {
   "src": "https://www.ovocnysvetozor.cz/images/galerie-detail-pobocky/vodickova/Vodickova5.jpg",
   "alt": "Ovocný Světozor",
   "page": "https://www.ovocnysvetozor.cz/",
   "by": "ovocnysvetozor.cz"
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
   "src": "https://snappycdn.net/cms/98AWpdPSgyLcYO8Z1aRszZ5vf2zEJAFUANF2eRT-vV8/fit/800/99999/no/0/aHR0cHM6Ly9zMy5ldS1jZW50cmFsLTEuYW1hem9uYXdzLmNvbS9hcGkuY29udGVtYmVyLm1hbmdvd2ViLmN6L3NrYXV0c2t5aW5zdGl0dXQvMGNmMTdmNDktN2NhOS00YmRkLTgwYjAtOWFjMjljZjYwZGVlLmpwZWc.jpg",
   "alt": "The Fish House (Scout Institute)",
   "page": "https://www.skautskyinstitut.cz/skautsky-institut-v-rybarne",
   "by": "skautskyinstitut.cz"
  },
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
   "src": "https://d48-a.sdn.cz/d_48/c_img_E_D/NeZQSU.jpeg?fl=res,800,,3|webp,70",
   "alt": "Pivní Přístav",
   "page": "https://www.firmy.cz/detail/13987545-pivni-pristav-praha-nove-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_qG_A/kb4JgeTdkDyuEmB4y0IM8lOp/49df.jpeg?fl=res,800,,3|webp,70",
   "alt": "Pivní Přístav",
   "page": "https://www.firmy.cz/detail/13987545-pivni-pristav-praha-nove-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_of_A/kOzkBkwYBTDPt7SjIFCCRH3/1fcd.jpeg?fl=res,800,,3|webp,70",
   "alt": "Pivní Přístav",
   "page": "https://www.firmy.cz/detail/13987545-pivni-pristav-praha-nove-mesto.html",
   "by": "firmy.cz"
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
   "src": "https://d48-a.sdn.cz/d_48/c_img_gX_E/BiPJI.jpeg?fl=res,800,,3|webp,70",
   "alt": "Smalterie enamel workshop",
   "page": "https://www.firmy.cz/detail/13217210-smalterie-praha-mala-strana.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/13075533/smaltum5.jpg",
   "alt": "Painted enamel mugs",
   "page": "https://prague.eu/en/objevujte/smaltum/",
   "by": "prague.eu"
  }
 ],
 "Kafka's head": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/David-%C4%8Cern%C3%BD%2C-Kafka.jpg/500px-David-%C4%8Cern%C3%BD%2C-Kafka.jpg?utm_source=cs.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kafka's head",
   "page": "https://commons.wikimedia.org/wiki/File:David-%C4%8Cern%C3%BD,-Kafka.jpg",
   "by": "Jindřich Nosek (NoJin)",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/David-%C4%8Cern%C3%BD%2C-Franz-Kafka%2C-opposite_orientation-2014%29.jpg/500px-David-%C4%8Cern%C3%BD%2C-Franz-Kafka%2C-opposite_orientation-2014%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kafka's head",
   "page": "https://commons.wikimedia.org/wiki/File:David-%C4%8Cern%C3%BD,-Franz-Kafka,-opposite_orientation-2014).jpg",
   "by": "Jindřich Nosek (NoJin)",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Prague%2C_Czech_Republic%2C_April_2016_-_350.jpg/500px-Prague%2C_Czech_Republic%2C_April_2016_-_350.jpg?utm_source=cs.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Kafka's head",
   "page": "https://commons.wikimedia.org/wiki/File:Prague,_Czech_Republic,_April_2016_-_350.jpg",
   "by": "Another Believer",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Dancing House": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/CZ_Praha_Dancing_House.JPG/500px-CZ_Praha_Dancing_House.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Dancing House",
   "page": "https://commons.wikimedia.org/wiki/File:CZ_Praha_Dancing_House.JPG",
   "by": ":ru:User:(WT-ru) Digr",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/%22Dancing_House%22_in_Prague_2.JPG/500px-%22Dancing_House%22_in_Prague_2.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Dancing House",
   "page": "https://commons.wikimedia.org/wiki/File:%22Dancing_House%22_in_Prague_2.JPG",
   "by": "Interfase",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/CZ-prag-tanzendes-haus-nacht.jpg/500px-CZ-prag-tanzendes-haus-nacht.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Dancing House",
   "page": "https://commons.wikimedia.org/wiki/File:CZ-prag-tanzendes-haus-nacht.jpg",
   "by": "Balou46",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Lennon Wall": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Lennonova_ze%C4%8F_10-2022_%283%29.jpg/500px-Lennonova_ze%C4%8F_10-2022_%283%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Lennon Wall",
   "page": "https://commons.wikimedia.org/wiki/File:Lennonova_ze%C4%8F_10-2022_(3).jpg",
   "by": "Marie Čcheidzeová",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Lennonova_ze%C4%8F_jako_venkovn%C3%AD_galerie.jpg/500px-Lennonova_ze%C4%8F_jako_venkovn%C3%AD_galerie.jpg?utm_source=cs.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Lennon Wall",
   "page": "https://commons.wikimedia.org/wiki/File:Lennonova_ze%C4%8F_jako_venkovn%C3%AD_galerie.jpg",
   "by": "Lennonova zeď",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Lennonova_ze%C4%8F_10-2022_%288%29.jpg/500px-Lennonova_ze%C4%8F_10-2022_%288%29.jpg?utm_source=de.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Lennon Wall",
   "page": "https://commons.wikimedia.org/wiki/File:Lennonova_ze%C4%8F_10-2022_(8).jpg",
   "by": "Marie Čcheidzeová",
   "license": "CC BY-SA 4.0"
  }
 ],
 "Žižkov TV Tower": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/CZ-Prag-zizkov-tv-turm.jpg/500px-CZ-Prag-zizkov-tv-turm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Žižkov TV Tower",
   "page": "https://commons.wikimedia.org/wiki/File:CZ-Prag-zizkov-tv-turm.jpg",
   "by": "Balou46",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Miminka_Davida_%C4%8Cern%C3%A9ho.jpg/500px-Miminka_Davida_%C4%8Cern%C3%A9ho.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Žižkov TV Tower",
   "page": "https://commons.wikimedia.org/wiki/File:Miminka_Davida_%C4%8Cern%C3%A9ho.jpg",
   "by": "User:Prazak, cs:User:Zp",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://towerpark.cz/wp-content/uploads/2021/11/vez-tower-observator.jpg",
   "alt": "Žižkov TV Tower",
   "page": "https://towerpark.cz/",
   "by": "towerpark.cz"
  }
 ],
 "Hanging man statue": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Cern%C3%BD_hanging_statue.JPG/500px-Cern%C3%BD_hanging_statue.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Hanging man statue",
   "page": "https://commons.wikimedia.org/wiki/File:Cern%C3%BD_hanging_statue.JPG",
   "by": "No machine-readable author provided. Polypara",
   "license": "CC BY-SA 3.0"
  }
 ],
 "Peeing statues": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Praha%2C_Hergetova_cihelna%2C_%C4%8D%C5%AFraj%C3%ADc%C3%AD_font%C3%A1na_%283%29.jpg/500px-Praha%2C_Hergetova_cihelna%2C_%C4%8D%C5%AFraj%C3%ADc%C3%AD_font%C3%A1na_%283%29.jpg?utm_source=cs.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Peeing statues",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_Hergetova_cihelna,_%C4%8D%C5%AFraj%C3%ADc%C3%AD_font%C3%A1na_(3).jpg",
   "by": "Jan Polák",
   "license": "CC BY-SA 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Cern%C3%BDPeeingStatues.jpg/500px-Cern%C3%BDPeeingStatues.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Peeing statues",
   "page": "https://commons.wikimedia.org/wiki/File:Cern%C3%BDPeeingStatues.jpg",
   "by": "UkillaJJ",
   "license": "Public domain"
  }
 ],
 "Letná Metronome": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Metronom_Letna_stalin.jpg/500px-Metronom_Letna_stalin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Letná Metronome",
   "page": "https://commons.wikimedia.org/wiki/File:Metronom_Letna_stalin.jpg",
   "by": "Alisvolk",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Prague_Metronome_-_panoramio.jpg/500px-Prague_Metronome_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Letná Metronome",
   "page": "https://commons.wikimedia.org/wiki/File:Prague_Metronome_-_panoramio.jpg",
   "by": "Mister No",
   "license": "CC BY 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Prague_metronome_%2835927870681%29.jpg/500px-Prague_metronome_%2835927870681%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Letná Metronome",
   "page": "https://commons.wikimedia.org/wiki/File:Prague_metronome_(35927870681).jpg",
   "by": "Dmitry Djouce from London",
   "license": "CC BY 2.0"
  }
 ],
 "Mercuria Pankrác": [
  {
   "src": "https://mercurialaser.cz/wp-content/uploads/2024/06/mercuria-laser-game-arkady-88.jpg",
   "alt": "Mercuria Pankrác",
   "page": "https://mercurialaser.cz/en/pankrac/",
   "by": "mercurialaser.cz"
  },
  {
   "src": "https://mercurialaser.cz/wp-content/uploads/2025/10/a7408325-768x512.jpg",
   "alt": "Mercuria Pankrác",
   "page": "https://mercurialaser.cz/en/pankrac/",
   "by": "mercurialaser.cz"
  },
  {
   "src": "https://mercurialaser.cz/wp-content/uploads/2024/08/mercuria-laser-game-test3-komprimace-1024x682.jpeg",
   "alt": "Mercuria Pankrác",
   "page": "https://mercurialaser.cz/en/pankrac/",
   "by": "mercurialaser.cz"
  }
 ],
 "Cyber Arcade": [
  {
   "src": "https://cyberarcade.cz/img/underground-city_cyber_arcade.webp",
   "alt": "Cyber Arcade",
   "page": "https://cyberarcade.cz/en/",
   "by": "cyberarcade.cz"
  },
  {
   "src": "https://cyberarcade.cz/img/time-crisis-hrac_cyber_arcade.webp",
   "alt": "Cyber Arcade",
   "page": "https://cyberarcade.cz/en/",
   "by": "cyberarcade.cz"
  },
  {
   "src": "https://cyberarcade.cz/img/pinball-hraci_cyber_arcade.webp",
   "alt": "Cyber Arcade",
   "page": "https://cyberarcade.cz/en/",
   "by": "cyberarcade.cz"
  }
 ],
 "Výtopna Railway Restaurant": [
  {
   "src": "https://www.vytopna.cz/files/2023/06/th_vytopna-c-jirihlousekphoto-2905_880_660_fill.jpg",
   "alt": "Výtopna Railway Restaurant",
   "page": "https://www.vytopna.cz/cs/pobocky/praha-vaclavak/o-pobocce",
   "by": "vytopna.cz"
  },
  {
   "src": "https://www.vytopna.cz/files/2023/06/th_vytopna-c-jirihlousekphoto-3004_880_660_fill.jpg",
   "alt": "Výtopna Railway Restaurant",
   "page": "https://www.vytopna.cz/cs/pobocky/praha-vaclavak/o-pobocce",
   "by": "vytopna.cz"
  },
  {
   "src": "https://www.vytopna.cz/files/2024/11/th_jrk3346_880_440_fill.jpg",
   "alt": "Výtopna Railway Restaurant",
   "page": "https://www.vytopna.cz/cs/pobocky/praha-vaclavak/o-pobocce",
   "by": "vytopna.cz"
  }
 ],
 "Vzorkovna (Dog Bar)": [
  {
   "src": "https://static.tildacdn.net/tild3962-3662-4265-a138-633163336434/PXL_20220807_2134459.jpg",
   "alt": "Vzorkovna (Dog Bar)",
   "page": "https://vzorkovna.biz",
   "by": "vzorkovna.biz"
  },
  {
   "src": "https://static.tildacdn.net/tild3639-3263-4562-a636-636164323131/PXL_20220806_2000413.jpg",
   "alt": "Vzorkovna (Dog Bar)",
   "page": "https://vzorkovna.biz",
   "by": "vzorkovna.biz"
  },
  {
   "src": "https://static.tildacdn.net/tild3537-6263-4862-b636-343133616332/PXL_20220806_2101072.jpg",
   "alt": "Vzorkovna (Dog Bar)",
   "page": "https://vzorkovna.biz",
   "by": "vzorkovna.biz"
  }
 ],
 "Nightmare Horror Bar": [
  {
   "src": "https://static.wixstatic.com/media/5d8400_3bf062e66901498080ffef72496c6ee9~mv2.jpg/v1/fill/w_700,h_470,al_c,q_80/a.jpg",
   "alt": "Nightmare Horror Bar",
   "page": "https://www.nightmare-bar.com/en/gallery",
   "by": "nightmare-bar.com"
  },
  {
   "src": "https://static.wixstatic.com/media/5d8400_46a07a7dd03f4cb382a1baef956cc845~mv2.jpg/v1/fill/w_700,h_470,al_c,q_80/a.jpg",
   "alt": "Nightmare Horror Bar",
   "page": "https://www.nightmare-bar.com/en/gallery",
   "by": "nightmare-bar.com"
  },
  {
   "src": "https://static.wixstatic.com/media/5d8400_b063eee0c4724cbf888531e9298b4509~mv2.jpg/v1/fill/w_700,h_470,al_c,q_80/a.jpg",
   "alt": "Nightmare Horror Bar",
   "page": "https://www.nightmare-bar.com/en/gallery",
   "by": "nightmare-bar.com"
  }
 ],
 "The Alchemist Bar": [
  {
   "src": "https://www.thealchemistbar.cz/photos/2018-10-28/eb04dd539ee53a65eb7eacdd22ce544e.large.jpg",
   "alt": "The Alchemist Bar",
   "page": "https://www.thealchemistbar.cz/en",
   "by": "thealchemistbar.cz"
  },
  {
   "src": "https://www.thealchemistbar.cz/photos/2021-11-06/e69234f9ffd7c1a0109fec2ef80f0409.thumb.jpg",
   "alt": "The Alchemist Bar",
   "page": "https://www.thealchemistbar.cz/en",
   "by": "thealchemistbar.cz"
  },
  {
   "src": "https://www.thealchemistbar.cz/photos/2017-07-01/e7eac6a42140fed8054be59709c687c5.large.jpg",
   "alt": "The Alchemist Bar",
   "page": "https://www.thealchemistbar.cz/en",
   "by": "thealchemistbar.cz"
  }
 ],
 "Cross Club": [
  {
   "src": "https://www.crossclub.cz/data/resized/files/galerie/dolni-stage/400x267-d555-mg-9909.jpg",
   "alt": "Cross Club",
   "page": "https://www.crossclub.cz/en/",
   "by": "crossclub.cz"
  },
  {
   "src": "https://www.crossclub.cz/data/resized/files/galerie/interier/400x267-5b93-7.jpg",
   "alt": "Cross Club",
   "page": "https://www.crossclub.cz/en/",
   "by": "crossclub.cz"
  },
  {
   "src": "https://www.crossclub.cz/data/resized/files/galerie/dolni-stage/400x218-8bdb-bar2.jpg",
   "alt": "Cross Club",
   "page": "https://www.crossclub.cz/en/",
   "by": "crossclub.cz"
  }
 ],
 "Fuchs2": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_QM_q/KT6D8j.jpeg?fl=res,800,,3|webp,70",
   "alt": "Fuchs2",
   "page": "https://www.firmy.cz/detail/13225557-klub-fuchs-2-praha-holesovice.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://static.wixstatic.com/media/39a8c2_773b5d8657ee4083ba1c6e8af8b4a143~mv2.jpg/v1/fill/w_700,h_470,al_c,q_80/a.jpg",
   "alt": "Fuchs2",
   "page": "https://www.fuchs2.cz/",
   "by": "fuchs2.cz"
  }
 ],
 "Epic": [
  {
   "src": "https://www.epicprague.com/data/slider/header-001-87ycrdqvzd.jpg",
   "alt": "Epic",
   "page": "https://www.epicprague.com/en/",
   "by": "epicprague.com"
  },
  {
   "src": "https://www.epicprague.com/upload/temp/pages/mat0080-z5iai0k1c6-crop-1000-600.jpg",
   "alt": "Epic",
   "page": "https://www.epicprague.com/en/",
   "by": "epicprague.com"
  },
  {
   "src": "https://www.epicprague.com/upload/temp/pages/mat0116-grgbw2bh7r-crop-1000-600.jpg",
   "alt": "Epic",
   "page": "https://www.epicprague.com/en/",
   "by": "epicprague.com"
  }
 ],
 "Lucerna Music Bar": [
  {
   "src": "https://musicbar.cz/wp-content/themes/musicbarcz/photo/about.jpg",
   "alt": "Lucerna Music Bar",
   "page": "https://musicbar.cz/en/klub/",
   "by": "musicbar.cz"
  },
  {
   "src": "https://musicbar.cz/wp-content/themes/musicbarcz/photo/h3.jpg",
   "alt": "Lucerna Music Bar",
   "page": "https://musicbar.cz/en/klub/",
   "by": "musicbar.cz"
  },
  {
   "src": "https://musicbar.cz/wp-content/themes/musicbarcz/photo/h4.jpg",
   "alt": "Lucerna Music Bar",
   "page": "https://musicbar.cz/en/klub/",
   "by": "musicbar.cz"
  }
 ],
 "Jazz Dock": [
  {
   "src": "https://www.jazzdock.cz/media/cache/event300w/uploads/images/gallery/img-1221-6aec6b502ebae155504866.jpg",
   "alt": "Jazz Dock",
   "page": "https://www.jazzdock.cz/foto/en",
   "by": "jazzdock.cz"
  },
  {
   "src": "https://www.jazzdock.cz/uploads/images/gallery/img-5002-69bbeae4885b9851038239.jpg",
   "alt": "Jazz Dock",
   "page": "https://www.jazzdock.cz/foto/en",
   "by": "jazzdock.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_H_H/p0Ih8e.jpeg?fl=res,800,,3|webp,70",
   "alt": "Jazz Dock",
   "page": "https://www.firmy.cz/detail/2385231-jazz-dock-praha-smichov.html",
   "by": "firmy.cz"
  }
 ],
 "Roxy": [
  {
   "src": "https://www.roxy.cz/upload/pages/756e67e7801ec5bc55fbb72795f96da3.jpg",
   "alt": "Roxy",
   "page": "https://www.roxy.cz/en/club/",
   "by": "roxy.cz"
  },
  {
   "src": "https://www.roxy.cz/upload/pages/6322c56a172e62929d87e2c03bd6d93f.jpg",
   "alt": "Roxy",
   "page": "https://www.roxy.cz/en/club/",
   "by": "roxy.cz"
  },
  {
   "src": "https://www.roxy.cz/upload/pages/roxyvisuals03-KetRtqR7lS.jpg",
   "alt": "Roxy",
   "page": "https://www.roxy.cz/en/club/",
   "by": "roxy.cz"
  }
 ],
 "Joystick Arcade Bar": [
  {
   "src": "https://www.joystickbar.cz/_astro/flippery.CVMy_QBo_Z2vcyIp.webp",
   "alt": "Joystick Arcade Bar",
   "page": "https://www.joystickbar.cz/",
   "by": "joystickbar.cz"
  },
  {
   "src": "https://www.joystickbar.cz/_astro/automaty.oksQYcpR_1ipF0M.webp",
   "alt": "Joystick Arcade Bar",
   "page": "https://www.joystickbar.cz/",
   "by": "joystickbar.cz"
  },
  {
   "src": "https://www.joystickbar.cz/_astro/pipa-tetris.JGer8V9w_1DKDOk.webp",
   "alt": "Joystick Arcade Bar",
   "page": "https://www.joystickbar.cz/",
   "by": "joystickbar.cz"
  }
 ],
 "Na skleničku": [
  {
   "src": "https://www.nasklenicku.com/assets/naskl4-CgP0-tV-.jpg",
   "alt": "Na skleničku",
   "page": "https://www.nasklenicku.com/",
   "by": "nasklenicku.com"
  },
  {
   "src": "https://www.nasklenicku.com/assets/Naskl3-DEds5t9m.jpg",
   "alt": "Na skleničku",
   "page": "https://www.nasklenicku.com/",
   "by": "nasklenicku.com"
  }
 ],
 "Main Post Office": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/30172052/Ceska_posta_-_interier-wiki-1024x683.jpg",
   "alt": "Main Post Office",
   "page": "https://prague.eu/cs/objevujte/ceska-posta-hlavni-posta/",
   "by": "prague.eu"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/25/250fdb1a-b468-453d-87dc-abb959018135.webp?v=20240917175830",
   "alt": "Main Post Office",
   "page": "https://www.kudyznudy.cz/ceska-nej/architektonicke/posta-praha",
   "by": "kudyznudy.cz"
  },
  {
   "src": "https://cdn.kudyznudy.cz/files/e7/e7b874c6-8bcf-4f73-ae62-3788d86fc318.webp?v=20240917175830",
   "alt": "Main Post Office",
   "page": "https://www.kudyznudy.cz/ceska-nej/architektonicke/posta-praha",
   "by": "kudyznudy.cz"
  }
 ],
 "Kantýna": [
  {
   "src": "https://data.eu.cntmbr.com/ambiente/ambiente-prod/497ee169-accf-4040-9fb0-b8680ac908a2.jpeg",
   "alt": "Kantýna",
   "page": "https://www.kantyna.ambi.cz/",
   "by": "kantyna.ambi.cz"
  },
  {
   "src": "https://data.eu.cntmbr.com/ambiente/ambiente-prod/522e01cd-a7b8-4f5a-affa-ad9b5c3333f7.jpeg",
   "alt": "Kantýna",
   "page": "https://www.kantyna.ambi.cz/",
   "by": "kantyna.ambi.cz"
  }
 ],
 "Špejle": [
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/12/14142948/spejle1-3.jpg",
   "alt": "Špejle",
   "page": "https://prague.eu/en/objevujte/spejle-jindrisska/",
   "by": "prague.eu"
  },
  {
   "src": "https://cdn.praguecitytourism.city/2024/12/14142938/spejle1-fb2-819x1024.jpg",
   "alt": "Špejle",
   "page": "https://prague.eu/en/objevujte/spejle-jindrisska/",
   "by": "prague.eu"
  }
 ],
 "Wokin": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_QN_z/aZgP8B.jpeg?fl=res,800,,3|webp,70",
   "alt": "Wokin",
   "page": "https://www.firmy.cz/detail/13267698-wokin-praha-nove-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oa_A/nO7kYQIzllEEv2CaHDhEcqA/2a6e.jpeg?fl=res,800,,3|webp,70",
   "alt": "Wokin",
   "page": "https://www.firmy.cz/detail/13267698-wokin-praha-nove-mesto.html",
   "by": "firmy.cz"
  }
 ],
 "Vietfood": [
  {
   "src": "https://www.vietfood.cz/images/VF02.jpg",
   "alt": "Vietfood",
   "page": "https://www.vietfood.cz",
   "by": "vietfood.cz"
  },
  {
   "src": "https://www.vietfood.cz/images/VF04.jpg",
   "alt": "Vietfood",
   "page": "https://www.vietfood.cz",
   "by": "vietfood.cz"
  },
  {
   "src": "https://www.vietfood.cz/images/VF01.jpg",
   "alt": "Vietfood",
   "page": "https://www.vietfood.cz",
   "by": "vietfood.cz"
  }
 ],
 "Banh-mi-ba": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_m3_A/nb4N2OmYQBTB8IVEBfQUIt/d2cd.jpeg?fl=res,800,,3|webp,70",
   "alt": "Banh-mi-ba",
   "page": "https://www.firmy.cz/detail/13084024-banh-mi-ba-praha-nove-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_QP_q/owmDZm.jpeg?fl=res,800,,3|webp,70",
   "alt": "Banh-mi-ba",
   "page": "https://www.firmy.cz/detail/13084024-banh-mi-ba-praha-nove-mesto.html",
   "by": "firmy.cz"
  }
 ],
 "Křeček butcher and deli (KK)": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oc_A/nPvSisOTaMpzErCsqEAJdLR/0a49.jpeg?fl=res,800,,3|webp,70",
   "alt": "Křeček butcher and deli (KK)",
   "page": "https://www.firmy.cz/detail/13849967-maso-uzeniny-milos-krecek-kk-praha-nove-mesto.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_oc_A/nPvSisOTaMEDEzpCrzEAJfDI/b009.jpeg?fl=res,800,,3|webp,70",
   "alt": "Křeček butcher and deli (KK)",
   "page": "https://www.firmy.cz/detail/13849967-maso-uzeniny-milos-krecek-kk-praha-nove-mesto.html",
   "by": "firmy.cz"
  }
 ],
 "Jindřišská Tower": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/13103110/p8201136-scaled.jpg",
   "alt": "Jindřišská Tower",
   "page": "https://prague.eu/en/objevujte/jindrisska-tower-jindrisska-vez/",
   "by": "prague.eu"
  },
  {
   "src": "https://www.jindrisskavez.cz/images/restaurant_zvonice.png",
   "alt": "Jindřišská Tower",
   "page": "https://www.jindrisskavez.cz/cs",
   "by": "jindrisskavez.cz"
  }
 ],
 "Edison Filmhub": [
  {
   "src": "https://edisonfilmhub.cz/TEMPLATE/IMG/FOTO/kavarna1.jpg",
   "alt": "Edison Filmhub",
   "page": "https://edisonfilmhub.cz/en/cafe",
   "by": "edisonfilmhub.cz"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Edison_Filmhub_Cinema%2C_Bratislava%2C_2026.jpg/960px-Edison_Filmhub_Cinema%2C_Bratislava%2C_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Edison Filmhub",
   "page": "https://commons.wikimedia.org/wiki/File:Edison_Filmhub_Cinema,_Bratislava,_2026.jpg",
   "by": "Edison Filmhub",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Edison_Filmhub.jpg/960px-Edison_Filmhub.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Edison Filmhub",
   "page": "https://commons.wikimedia.org/wiki/File:Edison_Filmhub.jpg",
   "by": "OhanaUnited       Talk page",
   "license": "CC BY-SA 3.0"
  }
 ],
 "U Černého vola (Black Ox)": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Praha%2C_U_%C4%8Cern%C3%A9ho_vola%2C_lok%C3%A1l.jpg/960px-Praha%2C_U_%C4%8Cern%C3%A9ho_vola%2C_lok%C3%A1l.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "U Černého vola (Black Ox)",
   "page": "https://commons.wikimedia.org/wiki/File:Praha,_U_%C4%8Cern%C3%A9ho_vola,_lok%C3%A1l.jpg",
   "by": "Palickap",
   "license": "CC BY-SA 4.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_vola%2C_U_zlat%C3%A9ho_vola%2C_U_sv._Luk%C3%A1%C5%A1e_%28Hrad%C4%8Dany%29%2C_Praha_1%2C_Loret%C3%A1nsk%C3%A9_n%C3%A1m.%2C_%C3%9Avoz_1%2C_Hrad%C4%8Dany.JPG/960px-M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_vola%2C_U_zlat%C3%A9ho_vola%2C_U_sv._Luk%C3%A1%C5%A1e_%28Hrad%C4%8Dany%29%2C_Praha_1%2C_Loret%C3%A1nsk%C3%A9_n%C3%A1m.%2C_%C3%9Avoz_1%2C_Hrad%C4%8Dany.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "U Černého vola (Black Ox)",
   "page": "https://commons.wikimedia.org/wiki/File:M%C4%9B%C5%A1%C5%A5ansk%C3%BD_d%C5%AFm_U_%C4%8Dern%C3%A9ho_vola,_U_zlat%C3%A9ho_vola,_U_sv._Luk%C3%A1%C5%A1e_(Hrad%C4%8Dany),_Praha_1,_Loret%C3%A1nsk%C3%A9_n%C3%A1m.,_%C3%9Avoz_1,_Hrad%C4%8Dany.JPG",
   "by": "Michal Kmínek",
   "license": "CC BY-SA 3.0"
  }
 ],
 "U Hrocha (Hippo)": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_H_D/0zYBEaq.jpeg?fl=res,800,,3|webp,70",
   "alt": "U Hrocha (Hippo)",
   "page": "https://www.firmy.cz/detail/336158-u-hrocha-praha-mala-strana.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_gZ_m/0ThTZc.jpeg?fl=res,800,,3|webp,70",
   "alt": "U Hrocha (Hippo)",
   "page": "https://www.firmy.cz/detail/336158-u-hrocha-praha-mala-strana.html",
   "by": "firmy.cz"
  }
 ],
 "U Zlatého tygra (Golden Tiger)": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/19094331/tyg1-768x512.jpg",
   "alt": "U Zlatého tygra (Golden Tiger)",
   "page": "https://prague.eu/en/objevujte/u-zlateho-tygra-beerhall/",
   "by": "prague.eu"
  },
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/03/19094411/tyg2-scaled.jpg",
   "alt": "U Zlatého tygra (Golden Tiger)",
   "page": "https://prague.eu/en/objevujte/u-zlateho-tygra-beerhall/",
   "by": "prague.eu"
  }
 ],
 "U Zlatého slona (Golden Elephant)": [
  {
   "src": "https://www.uzlatehoslona.cz/_astro/prostory.JF86jpjb_ZlQlXf.webp",
   "alt": "U Zlatého slona (Golden Elephant)",
   "page": "https://www.uzlatehoslona.cz/",
   "by": "uzlatehoslona.cz"
  },
  {
   "src": "https://www.uzlatehoslona.cz/_astro/salonek3.DgCKPniF_JlbL2.webp",
   "alt": "U Zlatého slona (Golden Elephant)",
   "page": "https://www.uzlatehoslona.cz/",
   "by": "uzlatehoslona.cz"
  }
 ],
 "Červený jelen (Red Stag)": [
  {
   "src": "https://static.wixstatic.com/media/2a7a2a_3e6ca06764134aad9cec26eaf967035d~mv2.webp/v1/fit/w_900,h_900,q_80/photo.jpg",
   "alt": "Červený jelen (Red Stag)",
   "page": "https://www.cervenyjelen.cz/?lang=en",
   "by": "cervenyjelen.cz"
  },
  {
   "src": "https://static.wixstatic.com/media/2a7a2a_83527def82694bc98b74a5426923e8e8~mv2.jpg/v1/fit/w_900,h_900,q_80/photo.jpg",
   "alt": "Červený jelen (Red Stag)",
   "page": "https://www.cervenyjelen.cz/?lang=en",
   "by": "cervenyjelen.cz"
  },
  {
   "src": "https://static.wixstatic.com/media/137460_d4fe30e76204487a9b8d59bcfa51359f~mv2.jpg/v1/fit/w_900,h_900,q_80/photo.jpg",
   "alt": "Červený jelen (Red Stag)",
   "page": "https://www.cervenyjelen.cz/?lang=en",
   "by": "cervenyjelen.cz"
  }
 ],
 "Dva kohouti (Two Roosters)": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/13070813/329130222-570812981357027-2610769954986642849-n-1-1024x683.jpg",
   "alt": "Dva kohouti (Two Roosters)",
   "page": "https://prague.eu/en/objevujte/dva-kohouti-the-two-roosters/",
   "by": "prague.eu"
  },
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2025/05/30142428/71702164_2156236781344513_9211499432988639232_n.jpg",
   "alt": "Dva kohouti (Two Roosters)",
   "page": "https://prague.eu/en/objevujte/dva-kohouti-the-two-roosters/",
   "by": "prague.eu"
  }
 ],
 "Hala 22 at Holešovice Market": [
  {
   "src": "https://cdn.prod.website-files.com/6695394a179570ff2aebaf0f/6aaab1d9413be212ec369496_6a27ed6b9e700be34d53c47e_Frantisek%20Stejskal_3_nahled.webp",
   "alt": "Hala 22 at Holešovice Market",
   "page": "https://www.holesovickatrznice.cz/hala-22",
   "by": "holesovickatrznice.cz"
  },
  {
   "src": "https://cdn.prod.website-files.com/6695394a179570ff2aebaf0f/6aaab1ddba5ceb55df4c66d1_6a27ed84db9587059c92005f_TER00642_nahled.webp",
   "alt": "Hala 22 at Holešovice Market",
   "page": "https://www.holesovickatrznice.cz/hala-22",
   "by": "holesovickatrznice.cz"
  }
 ],
 "Kasárna Karlín": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/28173922/kasarna-1-fb-1024x683.jpg",
   "alt": "Kasárna Karlín",
   "page": "https://prague.eu/cs/objevujte/kasarna-karlin/",
   "by": "prague.eu"
  },
  {
   "src": "https://pct-wp-prod.storage.googleapis.com/2024/03/13071012/348671769-1510413723098580-6137135359374833170-n.jpg",
   "alt": "Kasárna Karlín",
   "page": "https://prague.eu/cs/objevujte/kasarna-karlin/",
   "by": "prague.eu"
  }
 ],
 "Parlor Café": [
  {
   "src": "https://static.wixstatic.com/media/bc242d_6fc04dcf38d9424784994e305d303e4b~mv2.jpg/v1/fit/w_900,h_900,q_80/photo.jpg",
   "alt": "Parlor Café",
   "page": "https://www.parlor.cz",
   "by": "parlor.cz"
  },
  {
   "src": "https://static.wixstatic.com/media/bc242d_c72d6ed8760c4318a88e10ee111ac28a~mv2.jpg/v1/fit/w_900,h_900,q_80/photo.jpg",
   "alt": "Parlor Café",
   "page": "https://www.parlor.cz",
   "by": "parlor.cz"
  }
 ],
 "Hostinec U Tunelu": [
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_ob_A/kBj94XhVwDkOB27SDvgN3b/c112.jpeg?fl=res,800,,3|webp,70",
   "alt": "Hostinec U Tunelu",
   "page": "https://www.firmy.cz/detail/13382425-hostinec-u-tunelu-praha-karlin.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_qH_A/kb4JgeTdkBQkMFBLrDIac4q3/8608.jpeg?fl=res,800,,3|webp,70",
   "alt": "Hostinec U Tunelu",
   "page": "https://www.firmy.cz/detail/13382425-hostinec-u-tunelu-praha-karlin.html",
   "by": "firmy.cz"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_QR_4/CvIDVe.jpeg?fl=res,800,,3|webp,70",
   "alt": "Hostinec U Tunelu",
   "page": "https://www.firmy.cz/detail/13382425-hostinec-u-tunelu-praha-karlin.html",
   "by": "firmy.cz"
  }
 ],
 "Karlín walking tunnel": [
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Karlinsky_tunel3.JPG/960px-Karlinsky_tunel3.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Karlín walking tunnel",
   "page": "https://commons.wikimedia.org/wiki/File:Karlinsky_tunel3.JPG",
   "by": "Petr Vilgus",
   "license": "CC BY 3.0"
  },
  {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Neboj_Karlinsky_tunel_Praha.jpg/960px-Neboj_Karlinsky_tunel_Praha.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "alt": "Karlín walking tunnel",
   "page": "https://commons.wikimedia.org/wiki/File:Neboj_Karlinsky_tunel_Praha.jpg",
   "by": "Jeb",
   "license": "CC0"
  }
 ],
 "Taiko Ramen": [
  {
   "src": "https://designwanted.com/wp-content/uploads/2022/02/Taiko-restaurant-1-scaled.jpg",
   "alt": "Taiko Ramen",
   "page": "https://designwanted.com/taiko-ramen-bar-dark-interios-krystof-blazek/",
   "by": "designwanted.com"
  },
  {
   "src": "https://designwanted.com/wp-content/uploads/2022/02/Taiko-restaurant-4-scaled.jpg",
   "alt": "Taiko Ramen",
   "page": "https://designwanted.com/taiko-ramen-bar-dark-interios-krystof-blazek/",
   "by": "designwanted.com"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_p9_A/kcHp2YdDtDgLT0NGDGNy0zi/557d.jpeg?fl=res,800,,3|webp,70",
   "alt": "Taiko Ramen",
   "page": "https://www.firmy.cz/detail/13267663-taiko-praha-zizkov.html",
   "by": "firmy.cz"
  }
 ],
 "Museum of Senses": [
  {
   "src": "https://museumofsenses.cz/_astro/endless_disco_room.qM199mI8_Z1VrdIC.webp",
   "alt": "Museum of Senses",
   "page": "https://museumofsenses.cz/en/",
   "by": "museumofsenses.cz"
  },
  {
   "src": "https://museumofsenses.cz/_astro/ames_room.Dzg4cWzM_ZpDNKl.webp",
   "alt": "Museum of Senses",
   "page": "https://museumofsenses.cz/en/",
   "by": "museumofsenses.cz"
  },
  {
   "src": "https://museumofsenses.cz/og-image-prague.jpg",
   "alt": "Museum of Senses",
   "page": "https://museumofsenses.cz/en/",
   "by": "museumofsenses.cz"
  }
 ],
 "Museum of Fantastic Illusions": [
  {
   "src": "https://muzeumfantastickychiluzi.cz/wp-content/uploads/2020/09/64.jpg",
   "alt": "Museum of Fantastic Illusions",
   "page": "https://muzeumfantastickychiluzi.cz/cs/",
   "by": "muzeumfantastickychiluzi.cz"
  },
  {
   "src": "https://muzeumfantastickychiluzi.cz/wp-content/uploads/2020/09/61.jpg",
   "alt": "Museum of Fantastic Illusions",
   "page": "https://muzeumfantastickychiluzi.cz/cs/",
   "by": "muzeumfantastickychiluzi.cz"
  },
  {
   "src": "https://muzeumfantastickychiluzi.cz/wp-content/uploads/2019/12/8.ames-4ku3.jpg",
   "alt": "Museum of Fantastic Illusions",
   "page": "https://muzeumfantastickychiluzi.cz/cs/",
   "by": "muzeumfantastickychiluzi.cz"
  }
 ],
 "Rooftop ice rink at Máj": [
  {
   "src": "https://zena-in.cz/media/2026/12/01/67e5260197242-Zazitkove-kluziste-LEVELS-v-Maji-2-.jpg",
   "alt": "Rooftop ice rink at Máj",
   "page": "https://zena-in.cz/clanek/v-praze-se-da-bruslit-pet-pater-nad-narodni-tridou-kluziste-na-strese-maje-laka-i-na-zimni-program",
   "by": "zena-in.cz"
  }
 ],
 "Icepub": [
  {
   "src": "https://www.icepubprague.cz/files/responsive/720/0/snimek-obrazovky-2025-06-23-v-161032.png",
   "alt": "Icepub",
   "page": "https://www.icepubprague.cz/",
   "by": "icepubprague.cz"
  },
  {
   "src": "https://www.icepubprague.cz/files/responsive/720/0/snimek-obrazovky-2025-06-23-v-161130.png",
   "alt": "Icepub",
   "page": "https://www.icepubprague.cz/",
   "by": "icepubprague.cz"
  },
  {
   "src": "https://imgproxy.cdn.praguecitytourism.city/insecure/rt:fit/w:399/q:90/plain/https://pct-wp-prod.storage.googleapis.com/2025/08/03150025/icepub-f-0004-dsc-9112.jpg",
   "alt": "Icepub",
   "page": "https://prague.eu/en/objevujte/ice-pub-prague/",
   "by": "prague.eu"
  }
 ],
 "Petřín Tower and Mirror Maze": [
  {
   "src": "https://imgproxy.cdn.praguecitytourism.city/insecure/rt:fit/w:798/q:60/plain/https://pct-wp-prod.storage.googleapis.com/2024/03/14160723/DSC_6996-c.jpg",
   "alt": "Petřín Tower and Mirror Maze",
   "page": "https://prague.eu/en/objevujte/petrin-tower-petrinska-rozhledna/",
   "by": "prague.eu"
  },
  {
   "src": "https://imgproxy.cdn.praguecitytourism.city/insecure/rt:fit/w:798/q:60/plain/https://pct-wp-prod.storage.googleapis.com/2024/03/15094510/05-c-scaled.jpg",
   "alt": "Petřín Tower and Mirror Maze",
   "page": "https://prague.eu/en/objevujte/mirror-maze-zrcadlove-bludiste-na-petrine/",
   "by": "prague.eu"
  }
 ],
 "SaSaZu": [
  {
   "src": "https://www.sasazu-club.com/web/vip/lounge-gallery.webp",
   "alt": "SaSaZu",
   "page": "https://www.sasazu-club.com/",
   "by": "sasazu-club.com"
  },
  {
   "src": "https://d48-a.sdn.cz/d_48/c_img_QI_l/0iPB7.jpeg?fl=res,900,900,1|jpg,80",
   "alt": "SaSaZu",
   "page": "https://www.firmy.cz/?q=sasazu+praha",
   "by": "firmy.cz"
  }
 ],
 "DupleX": [
  {
   "src": "https://www.duplex.cz/wp-content/uploads/2026/03/davidenko_illumination-037.jpg",
   "alt": "DupleX",
   "page": "https://www.duplex.cz/gallery/",
   "by": "duplex.cz"
  },
  {
   "src": "https://www.duplex.cz/wp-content/uploads/2026/03/biggest-club-prague-duplex-scaled.jpg",
   "alt": "DupleX",
   "page": "https://www.duplex.cz/gallery/",
   "by": "duplex.cz"
  }
 ],
 "Moon Club": [
  {
   "src": "https://www.moonclub.cz/wp-content/uploads/2025/07/1689-moonclub-interier-lq-0061.jpg",
   "alt": "Moon Club",
   "page": "https://www.moonclub.cz/",
   "by": "moonclub.cz"
  },
  {
   "src": "https://www.moonclub.cz/wp-content/uploads/2025/06/moon-default-1024x576.jpg",
   "alt": "Moon Club",
   "page": "https://www.moonclub.cz/",
   "by": "moonclub.cz"
  }
 ],
 "New Year's Eve on Old Town Square": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/02/02130741/prgcity-0003-edit-1.jpg",
   "alt": "New Year's Eve on Old Town Square",
   "page": "https://prague.eu/en/akce/new-years-eve-at-old-town-square-2/",
   "by": "prague.eu"
  }
 ],
 "LEVELS at Máj": [
  {
   "src": "https://uodfyxbxztocxnfdihwk.supabase.co/storage/v1/object/public/media/photos/MAJ_arcade_zari_2024-12.webp",
   "alt": "LEVELS at Máj",
   "page": "https://www.levelsprague.com/fotogalerie",
   "by": "levelsprague.com"
  },
  {
   "src": "https://uodfyxbxztocxnfdihwk.supabase.co/storage/v1/object/public/media/photos/aktivita-autodrom.webp",
   "alt": "LEVELS at Máj",
   "page": "https://www.levelsprague.com/fotogalerie",
   "by": "levelsprague.com"
  },
  {
   "src": "https://uodfyxbxztocxnfdihwk.supabase.co/storage/v1/object/public/media/photos/minigolf20.webp",
   "alt": "LEVELS at Máj",
   "page": "https://www.levelsprague.com/fotogalerie",
   "by": "levelsprague.com"
  }
 ],
 "Letná Park": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/13095324/letenske-sady-1024x683.jpg",
   "alt": "Letná Park",
   "page": "https://prague.eu/en/objevujte/letna-park-letenske-sady/",
   "by": "prague.eu"
  }
 ],
 "Wenceslas Square": [
  {
   "src": "https://cdn.praguecitytourism.city/2024/03/13101948/amm1782-m-1024x683.jpg",
   "alt": "Wenceslas Square",
   "page": "https://prague.eu/en/objevujte/wenceslas-square-vaclavske-namesti/",
   "by": "prague.eu"
  }
 ]
};
