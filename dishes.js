const DISHES = [
    // ====================== الأسماك (20 طبق) ======================
    {id:1,cat:"fish",filters:"radda zait maqly singary",name:"بلطي",en:"Tilapia",zh:"罗非鱼",es:"Tilapia",de:"Tilapia",fr:"Tilapia",raw:"images/fish_raw/balti_raw.jpg",cooked:[
        {m:"ردة",i:"images/fish_cooked/balti_radda.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/balti_zait_w_lemon.jpg"},
        {m:"مقلي عادي",i:"images/fish_cooked/balti_maqly_aady.jpg"},
        {m:"مقلي سنجاري",i:"images/fish_cooked/balti_maqly_singary.jpg"}
    ],nutrition:"بروتين 22جم • سعرات120"},

    {id:2,cat:"fish",filters:"zait radda maqly mashwy singary",name:"بوري",en:"Mullet",zh:"鲻鱼",es:"Mújol",de:"Meeräsche",fr:"Mulet",raw:"images/fish_raw/bori_raw.jpg",cooked:[
        {m:"زيت وليمون",i:"images/fish_cooked/bori_zait_w_lemon.jpg"},
        {m:"ردة",i:"images/fish_cooked/bori_radda.jpg"},
        {m:"مقلي",i:"images/fish_cooked/bori_maqly.jpg"},
        {m:"مشوي سنجاري",i:"images/fish_cooked/bori_mashwy_singary.jpg"}
    ],nutrition:"بروتين20جم • سعرات110"},

    {id:3,cat:"fish",filters:"maqly mashwy zait",name:"دنيس",en:"Sea Bream",zh:"海鲷",es:"Dorada",de:"Goldbrasse",fr:"Daurade",raw:"images/fish_raw/denis_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/denis_maqly.jpg"},
        {m:"مشوي ردة",i:"images/fish_cooked/denis_mashwy_radda.jpg"},
        {m:"مشوي زيت وليمون",i:"images/fish_cooked/denis_mashwy_zait_w_lemon.jpg"}
    ],nutrition:"بروتين24جم • سعرات140"},

    {id:4,cat:"fish",filters:"maqly radda zait singary",name:"قاروص",en:"Sea Bass",zh:"海鲈",es:"Lubina",de:"Seebarsch",fr:"Bar",raw:"images/fish_raw/qarous_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/qarous_maqly.jpg"},
        {m:"ردة",i:"images/fish_cooked/qarous_radda.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/qarous_zait_w_lemon.jpg"},
        {m:"سنجاري",i:"images/fish_cooked/qarous_singary.jpg"}
    ],nutrition:"بروتين26جم • سعرات150"},

    {id:5,cat:"fish",filters:"maqly singary zait",name:"هامور",en:"Grouper",zh:"石斑鱼",es:"Mero",de:"Zackenbarsch",fr:"Mérou",raw:"images/fish_raw/hamour_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/hamour_maqly.jpg"},
        {m:"سنجاري",i:"images/fish_cooked/hamour_singary.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/hamour_zait_w_lemon.jpg"}
    ],nutrition:"بروتين25جم • سعرات155"},

    {id:6,cat:"fish",filters:"maqly radda zait",name:"شعور",en:"Rabbitfish",zh:"兔鱼",es:"Pez conejo",de:"Kaninchenfisch",fr:"Poisson-lapin",raw:"images/fish_raw/shoour_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/shoour_maqly.jpg"},
        {m:"ردة",i:"images/fish_cooked/shoour_radda.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/shoour_zait_w_lemon.jpg"}
    ],nutrition:"بروتين23جم • سعرات130"},

    {id:7,cat:"fish",filters:"maqly zait",name:"مرجان",en:"Coral Fish",zh:"珊瑚鱼",es:"Pez coral",de:"Korallenfisch",fr:"Poisson corail",raw:"images/fish_raw/margan_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/margan_maqly.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/margan_zait_w_lemon.jpg"}
    ],nutrition:"بروتين21جم • سعرات115"},

    {id:8,cat:"fish",filters:"maqly singary zait",name:"قشر بياض",en:"White Skin",zh:"白皮鱼",es:"Piel blanca",de:"Weißhaut",fr:"Peau blanche",raw:"images/fish_raw/qeshr_bayad_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/qeshr_bayad_maqly.jpg"},
        {m:"سنجاري",i:"images/fish_cooked/qeshr_bayad_singary.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/qeshr_bayad_zait_w_lemon.jpg"}
    ],nutrition:"بروتين27جم • سعرات145"},

    {id:9,cat:"fish",filters:"maqly singary zait",name:"لوت",en:"Monkfish",zh:"安康鱼",es:"Rape",de:"Seeteufel",fr:"Baudroie",raw:"images/fish_raw/loot_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/loot_maqly.jpg"},
        {m:"سنجاري",i:"images/fish_cooked/loot_singary.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/loot_zait_w_lemon.jpg"}
    ],nutrition:"بروتين28جم • سعرات160"},

    {id:10,cat:"fish",filters:"maqly singary zait",name:"ناجل",en:"Nagel",zh:"纳格尔鱼",es:"Pez Nagel",de:"Nagel-Fisch",fr:"Poisson Nagel",raw:"images/fish_raw/nagel_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/nagel_maqly.jpg"},
        {m:"سنجاري",i:"images/fish_cooked/nagel_singary.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/nagel_zait_w_lemon.jpg"}
    ],nutrition:"بروتين24جم • سعرات135"},

    {id:11,cat:"fish",filters:"maqly singary zait",name:"شريفة",en:"Sharifa",zh:"谢里法鱼",es:"Sharifa",de:"Sharifa",fr:"Sharifa",raw:"images/fish_raw/sharifa_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/sharifa_maqly.jpg"},
        {m:"سنجاري",i:"images/fish_cooked/sharifa_singary.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/sharifa_zait_w_lemon.jpg"}
    ],nutrition:"بروتين22جم • سعرات120"},

    {id:12,cat:"fish",filters:"maqly singary zait",name:"وقار",en:"Waqar",zh:"瓦卡尔鱼",es:"Waqar",de:"Waqar",fr:"Waqar",raw:"images/fish_raw/waqar_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/waqar_maqly.jpg"},
        {m:"سنجاري",i:"images/fish_cooked/waqar_singary.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/waqar_zait_w_lemon.jpg"}
    ],nutrition:"بروتين25جم • سعرات140"},

    {id:13,cat:"fish",filters:"maqly",name:"باربوني",en:"Red Mullet",zh:"红鲣",es:"Salmonete",de:"Rotbarbe",fr:"Rouget",raw:"images/fish_raw/barboni_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/barboni_maqly.jpg"}
    ],nutrition:"بروتين21جم • سعرات110"},

    {id:14,cat:"fish",filters:"maqly",name:"ماكارونا",en:"Makarona Fish",zh:"通心粉鱼",es:"Pez macarona",de:"Makarona-Fisch",fr:"Poisson macarona",raw:"images/fish_raw/makarona_fish_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/makarona_fish_maqly.jpg"}
    ],nutrition:"بروتين19جم • سعرات105"},

    {id:15,cat:"fish",filters:"maslouq grill eskandarany",name:"كابوريا",en:"Crab",zh:"螃蟹",es:"Cangrejo",de:"Krabbe",fr:"Crabe",raw:"images/fish_raw/kaboria_raw.jpg",cooked:[
        {m:"مسلوق",i:"images/fish_cooked/kaboria_maslouq.jpg"},
        {m:"جريل",i:"images/fish_cooked/kaboria_grill.jpg"},
        {m:"اسكندراني",i:"images/fish_cooked/kaboria_eskandarany.jpg"}
    ],nutrition:"بروتين18جم • سعرات100"},

    {id:16,cat:"fish",filters:"maqly zait",name:"ثعبان البحر",en:"Eel",zh:"鳗鱼",es:"Anguila",de:"Aal",fr:"Anguille",raw:"images/fish_raw/thaaban_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/thaaban_maqly.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/thaaban_zait_w_lemon.jpg"}
    ],nutrition:"بروتين23جم • سعرات180"},

    {id:17,cat:"fish",filters:"maslouq eskandarany",name:"بلح البحر",en:"Mussels",zh:"贻贝",es:"Mejillones",de:"Muscheln",fr:"Moules",raw:"images/fish_raw/balah_el_bahr_raw.jpg",cooked:[
        {m:"مسلوق",i:"images/fish_cooked/balah_el_bahr_maslouq.jpg"},
        {m:"اسكندراني",i:"images/fish_cooked/balah_el_bahr_eskandarany.jpg"}
    ],nutrition:"بروتين24جم • سعرات170"},

    {id:18,cat:"fish",filters:"maqly mashwy zait",name:"بطارخ",en:"Fish Roe",zh:"鱼子酱",es:"Huevas de pescado",de:"Fischrogen",fr:"Œufs de poisson",raw:"images/fish_raw/batarokh_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/batarokh_maqly.jpg"},
        {m:"مشوي زبدة",i:"images/fish_cooked/batarokh_mashwy_zebda.jpg"},
        {m:"زيت وليمون",i:"images/fish_cooked/batarokh_zait_w_lemon.jpg"}
    ],nutrition:"بروتين28جم • سعرات220"},

    {id:19,cat:"fish",filters:"mashwy",name:"كابوريا لحم",en:"Crab Meat",zh:"蟹肉",es:"Carne de cangrejo",de:"Krabbenfleisch",fr:"Chair de crabe",raw:"images/fish_raw/kaboria_lahm_raw.jpg",cooked:[
        {m:"مشوي",i:"images/fish_cooked/kaboria_lahm_mashwy.jpg"}
    ],nutrition:"بروتين20جم • سعرات95"},

    {id:20,cat:"fish",filters:"maqly mashwy",name:"سبيط",en:"Cuttlefish",zh:"墨鱼",es:"Sepia",de:"Tintenfisch",fr:"Seiche",raw:"images/fish_raw/spit_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/spit_maqly.jpg"},
        {m:"مشوي",i:"images/fish_cooked/spit_mashwy.jpg"}
    ],nutrition:"بروتين25جم • سعرات140"},

    // ====================== الجمبري (3 أطباق) ======================
    {id:21,cat:"shrimp",filters:"mashwy maqly",name:"جمبري لحم",en:"Shrimp Meat",zh:"虾肉",es:"Carne de camarón",de:"Garnelenfleisch",fr:"Chair de crevette",raw:"images/shrimp/shrimp_lahm_raw.jpg",cooked:[
        {m:"مشوي",i:"images/shrimp/shrimp_lahm_mashwy.jpg"},
        {m:"مقلي",i:"images/shrimp/shrimp_lahm_maqly.jpg"}
    ],nutrition:"بروتين24جم • سعرات99"},

    {id:22,cat:"shrimp",filters:"mashwy maqly",name:"جمبري قشر",en:"Shell-on Shrimp",zh:"带壳虾",es:"Camarón con cáscara",de:"Garnelen mit Schale",fr:"Crevette avec coquille",raw:"images/shrimp/shrimp_qeshr_raw.jpg",cooked:[
        {m:"مشوي",i:"images/shrimp/shrimp_qeshr_mashwy.jpg"},
        {m:"مقلي",i:"images/shrimp/shrimp_qeshr_maqly.jpg"}
    ],nutrition:"بروتين22جم • سعرات95"},

    {id:23,cat:"shrimp",filters:"maqly",name:"كفتة جمبري",en:"Shrimp Kofta",zh:"虾肉串",es:"Kofta de camarón",de:"Garnelen-Kofta",fr:"Kofta de crevette",raw:"images/shrimp/kofta_shrimp_raw.jpg",cooked:[
        {m:"مقلي",i:"images/shrimp/kofta_shrimp_maqly.jpg"}
    ],nutrition:"بروتين25جم • سعرات130"},

    // ====================== الفيليه (3 أطباق) ======================
    {id:24,cat:"fillet",filters:"maqly mashwy",name:"فيليه قشر بياض",en:"White Skin Fillet",zh:"白皮鱼柳",es:"Filete piel blanca",de:"Weißhautfilet",fr:"Filet peau blanche",raw:"images/fillet/fillet_qeshr_bayad_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fillet/fillet_qeshr_bayad_maqly.jpg"},
        {m:"مشوي",i:"images/fillet/fillet_qeshr_bayad_mashwy.jpg"}
    ],nutrition:"بروتين30جم • سعرات110"},

    {id:25,cat:"fillet",filters:"maqly mashwy",name:"فيليه بلطي",en:"Tilapia Fillet",zh:"罗非鱼柳",es:"Filete de tilapia",de:"Tilapiafilet",fr:"Filet de tilapia",raw:"images/fillet/fillet_balti_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fillet/fillet_balti_maqly.jpg"},
        {m:"مشوي",i:"images/fillet/fillet_balti_mashwy.jpg"}
    ],nutrition:"بروتين25جم • سعرات100"},

    {id:26,cat:"fillet",filters:"maqly mashwy",name:"فيليه وقار",en:"Waqar Fillet",zh:"瓦卡尔鱼柳",es:"Filete Waqar",de:"Waqarfilet",fr:"Filet Waqar",raw:"images/fillet/fillet_waqar_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fillet/fillet_waqar_maqly.jpg"},
        {m:"مشوي",i:"images/fillet/fillet_waqar_mashwy.jpg"}
    ],nutrition:"بروتين32جم • سعرات140"},

    // ====================== الوجبات والأرز (4 أطباق) ======================
    {id:27,cat:"meals",name:"وجبة جمبري وسبيط",en:"Shrimp & Cuttlefish Meal",zh:"虾与乌贼套餐",es:"Comida de camarón y sepia",de:"Garnelen & Tintenfisch Mahlzeit",fr:"Repas crevette & seiche",raw:"images/meals/meal_shrimp_squid.jpg",nutrition:"بروتين28جم • سعرات200"},
    {id:28,cat:"meals",name:"أرز جمبري",en:"Shrimp Rice",zh:"虾饭",es:"Arroz con camarón",de:"Garnelenreis",fr:"Riz aux crevettes",raw:"images/rice/shrimp_rice.jpg",nutrition:"بروتين15جم • سعرات250"},
    {id:29,cat:"meals",name:"أرز سي فود",en:"Seafood Rice",zh:"海鲜饭",es:"Arroz con mariscos",de:"Meeresfrüchte-Reis",fr:"Riz aux fruits de mer",raw:"images/rice/rice_seafood.jpg",nutrition:"بروتين20جم • سعرات280"},
    {id:30,cat:"meals",name:"وجبة سوبر",en:"Super Meal",zh:"超级套餐",es:"Comida Súper",de:"Super Mahlzeit",fr:"Repas Super",raw:"images/meals/meal_super.jpg",nutrition:"بروتين35جم • سعرات300"},

    // ====================== السندوتشات (13 طبق) ======================
    {id:31,cat:"sandwich",filters:"maqly",name:"سندوتش جمبري",en:"Shrimp Sandwich",zh:"虾三明治",es:"Sándwich de camarón",de:"Garnelen-Sandwich",fr:"Sandwich aux crevettes",raw:"images/sandwiches/sandwich_shrimp_placeholder.jpg",nutrition:"بروتين18جم • سعرات220"},
    {id:32,cat:"sandwich",filters:"maqly",name:"سندوتش فيليه",en:"Fillet Sandwich",zh:"鱼柳三明治",es:"Sándwich de filete",de:"Filet-Sandwich",fr:"Sandwich au filet",raw:"images/sandwiches/sandwich_fillet_placeholder.jpg",nutrition:"بروتين20جم • سعرات240"},
    {id:33,cat:"sandwich",filters:"maqly",name:"سندوتش كفتة جمبري",en:"Shrimp Kofta Sandwich",zh:"虾肉串三明治",es:"Sándwich de kofta de camarón",de:"Garnelen-Kofta-Sandwich",fr:"Sandwich kofta crevette",raw:"images/sandwiches/sandwich_kofta_shrimp_placeholder.jpg",nutrition:"بروتين22جم • سعرات260"},
    {id:34,cat:"sandwich",filters:"maqly fino",name:"سندوتش جمبري مقلي فينو",en:"Fried Shrimp Fino",zh:"炸虾法棍三明治",es:"Sándwich de camarón frito fino",de:"Frittierter Garnelen-Fino",fr:"Sandwich crevette frite fino",raw:"images/sandwiches/sandwich_shrimp_maqly_fino.jpg",nutrition:"بروتين18جم • سعرات220"},
    {id:35,cat:"sandwich",filters:"maqly balady",name:"سندوتش جمبري مقلي بلدي",en:"Fried Shrimp Balady",zh:"炸虾本地三明治",es:"Sándwich de camarón frito balady",de:"Frittierter Garnelen-Balady",fr:"Sandwich crevette frite balady",raw:"images/sandwiches/sandwich_shrimp_maqly_balady.jpg",nutrition:"بروتين18جم • سعرات230"},
    {id:36,cat:"sandwich",filters:"mashwy fino",name:"سندوتش جمبري مشوي فينو",en:"Grilled Shrimp Fino",zh:"烤虾法棍三明治",es:"Sándwich de camarón a la plancha fino",de:"Gegrillter Garnelen-Fino",fr:"Sandwich crevette grillée fino",raw:"images/sandwiches/sandwich_shrimp_mashwy_fino.jpg",nutrition:"بروتين19جم • سعرات210"},
    {id:37,cat:"sandwich",filters:"mashwy balady",name:"سندوتش جمبري مشوي بلدي",en:"Grilled Shrimp Balady",zh:"烤虾本地三明治",es:"Sándwich de camarón a la plancha balady",de:"Gegrillter Garnelen-Balady",fr:"Sandwich crevette grillée balady",raw:"images/sandwiches/sandwich_shrimp_mashwy_balady.jpg",nutrition:"بروتين19جم • سعرات220"},
    {id:38,cat:"sandwich",filters:"maqly fino",name:"سندوتش فيليه مقلي فينو",en:"Fried Fillet Fino",zh:"炸鱼柳法棍三明治",es:"Sándwich de filete frito fino",de:"Frittiertes Filet-Fino",fr:"Sandwich filet frit fino",raw:"images/sandwiches/sandwich_fillet_maqly_fino.jpg",nutrition:"بروتين20جم • سعرات240"},
    {id:39,cat:"sandwich",filters:"maqly balady",name:"سندوتش فيليه مقلي بلدي",en:"Fried Fillet Balady",zh:"炸鱼柳本地三明治",es:"Sándwich de filete frito balady",de:"Frittiertes Filet-Balady",fr:"Sandwich filet frit balady",raw:"images/sandwiches/sandwich_fillet_maqly_balady.jpg",nutrition:"بروتين20جم • سعرات250"},
    {id:40,cat:"sandwich",filters:"mashwy fino",name:"سندوتش فيليه مشوي فينو",en:"Grilled Fillet Fino",zh:"烤鱼柳法棍三明治",es:"Sándwich de filete a la plancha fino",de:"Gegrilltes Filet-Fino",fr:"Sandwich filet grillé fino",raw:"images/sandwiches/sandwich_fillet_mashwy_fino.jpg",nutrition:"بروتين21جم • سعرات230"},
    {id:41,cat:"sandwich",filters:"mashwy balady",name:"سندوتش فيليه مشوي بلدي",en:"Grilled Fillet Balady",zh:"烤鱼柳本地三明治",es:"Sándwich de filete a la plancha balady",de:"Gegrilltes Filet-Balady",fr:"Sandwich filet grillé balady",raw:"images/sandwiches/sandwich_fillet_mashwy_balady.jpg",nutrition:"بروتين21جم • سعرات240"},
    {id:42,cat:"sandwich",filters:"maqly fino",name:"سندوتش كفتة جمبري مقلي فينو",en:"Fried Shrimp Kofta Fino",zh:"炸虾肉串法棍三明治",es:"Sándwich de kofta frita fino",de:"Frittierter Garnelen-Kofta-Fino",fr:"Sandwich kofta crevette frite fino",raw:"images/sandwiches/sandwich_kofta_shrimp_maqly_fino.jpg",nutrition:"بروتين22جم • سعرات260"},
    {id:43,cat:"sandwich",filters:"maqly balady",name:"سندوتش كفتة جمبري مقلي بلدي",en:"Fried Shrimp Kofta Balady",zh:"炸虾肉串本地三明治",es:"Sándwich de kofta frita balady",de:"Frittierter Garnelen-Kofta-Balady",fr:"Sandwich kofta crevette frite balady",raw:"images/sandwiches/sandwich_kofta_shrimp_maqly_balady.jpg",nutrition:"بروتين22جم • سعرات270"},

    // ====================== السلطات (2 طبق) ======================
    {id:44,cat:"salad",name:"سلطة طحينة",en:"Tahini Salad",zh:"芝麻酱沙拉",es:"Ensalada de tahini",de:"Tahini-Salat",fr:"Salade tahini",raw:"images/salads/tahini_salad.jpg",nutrition:"بروتين5جم • سعرات80"},
    {id:45,cat:"salad",name:"بابا غنوج",en:"Baba Ghanoush",zh:"烤茄子泥",es:"Baba Ganoush",de:"Baba Ghanoush",fr:"Baba Ghanouj",raw:"images/salads/baba_ghanoush.jpg",nutrition:"بروتين6جم • سعرات90"}
];