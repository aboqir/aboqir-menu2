// 🍽️ قاعدة بيانات الأطباق - منيو أبو قير
// تم تحديثها بناءً على المنيو الفعلي للمطعم

const DISHES = [
    // ====================== الأسماك (20 طبق) ======================
    {id:1,cat:"fish",filters:"maqly",name:"بلطي",en:"Tilapia",zh:"罗非鱼",es:"Tilapia",de:"Tilapia",fr:"Tilapia",raw:"images/fish_raw/balti_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/balti_maqly.jpg"}
    ],nutrition:"بروتين 22جم • سعرات120"},

    {id:2,cat:"fish",filters:"maqly",name:"بوري",en:"Mullet",zh:"鲻鱼",es:"Mújol",de:"Meeräsche",fr:"Mulet",raw:"images/fish_raw/bori_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/bori_maqly.jpg"}
    ],nutrition:"بروتين20جم • سعرات110"},

    {id:3,cat:"fish",filters:"maqly",name:"قاروص",en:"Sea Bass",zh:"海鲈",es:"Lubina",de:"Seebarsch",fr:"Bar",raw:"images/fish_raw/qarous_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/qarous_maqly.jpg"}
    ],nutrition:"بروتين26جم • سعرات150"},

    {id:4,cat:"fish",filters:"maqly",name:"دنيس",en:"Sea Bream",zh:"海鲷",es:"Dorada",de:"Goldbrasse",fr:"Daurade",raw:"images/fish_raw/denis_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/denis_maqly.jpg"}
    ],nutrition:"بروتين24جم • سعرات140"},

    {id:5,cat:"fish",filters:"maqly",name:"هامور",en:"Grouper",zh:"石斑鱼",es:"Mero",de:"Zackenbarsch",fr:"Mérou",raw:"images/fish_raw/hamour_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/hamour_maqly.jpg"}
    ],nutrition:"بروتين25جم • سعرات155"},

    {id:6,cat:"fish",filters:"radda",name:"شعور",en:"Rabbitfish",zh:"兔鱼",es:"Pez conejo",de:"Kaninchenfisch",fr:"Poisson-lapin",raw:"images/fish_raw/shoour_raw.jpg",cooked:[
        {m:"ردة",i:"images/fish_cooked/shoour_radda.jpg"}
    ],nutrition:"بروتين23جم • سعرات130"},

    {id:7,cat:"fish",filters:"maqly",name:"مرجان",en:"Coral Fish",zh:"珊瑚鱼",es:"Pez coral",de:"Korallenfisch",fr:"Poisson corail",raw:"images/fish_raw/margan_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/margan_maqly.jpg"}
    ],nutrition:"بروتين21جم • سعرات115"},

    {id:8,cat:"fish",filters:"maqly",name:"ناجل",en:"Nagel",zh:"纳格尔鱼",es:"Pez Nagel",de:"Nagel-Fisch",fr:"Poisson Nagel",raw:"images/fish_raw/nagel_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/nagel_maqly.jpg"}
    ],nutrition:"بروتين24جم • سعرات135"},

    {id:9,cat:"fish",filters:"maqly",name:"بربوني",en:"Red Mullet",zh:"红飣",es:"Salmonete",de:"Rotbarbe",fr:"Rouget",raw:"images/fish_raw/barboni_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/barboni_maqly.jpg"}
    ],nutrition:"بروتين21جم • سعرات110"},

    {id:10,cat:"fish",filters:"maqly",name:"سمك مكرونة",en:"Makaroni Fish",zh:"通心粉鱼",es:"Pez macarona",de:"Makarona-Fisch",fr:"Poisson macarona",raw:"images/fish_raw/makarona_fish_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/makarona_fish_maqly.jpg"}
    ],nutrition:"بروتين19جم • سعرات105"},

    {id:11,cat:"fish",filters:"maqly",name:"سالمون",en:"Salmon",zh:"三文鱼",es:"Salmón",de:"Lachs",fr:"Saumon",raw:"images/fish_raw/salmon_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/salmon_maqly.jpg"}
    ],nutrition:"بروتين25جم • سعرات200"},

    {id:12,cat:"fish",filters:"maslouq",name:"بلح البحر",en:"Mussels",zh:"贻贝",es:"Mejillones",de:"Muscheln",fr:"Moules",raw:"images/fish_raw/balah_el_bahr_raw.jpg",cooked:[
        {m:"مسلوق",i:"images/fish_cooked/balah_el_bahr_maslouq.jpg"}
    ],nutrition:"بروتين24جم • سعرات170"},

    {id:13,cat:"fish",filters:"zait",name:"بطارخ",en:"Fish Roe",zh:"鱼子酱",es:"Huevas de pescado",de:"Fischrogen",fr:"Œufs de poisson",raw:"images/fish_raw/batarokh_raw.jpg",cooked:[
        {m:"زيت وليمون",i:"images/fish_cooked/batarokh_zait_w_lemon.jpg"}
    ],nutrition:"بروتين28جم • سعرات220"},

    {id:14,cat:"fish",filters:"mashwy",name:"كابوريا لحم",en:"Crab Meat",zh:"蟹肉",es:"Carne de cangrejo",de:"Krabbenfleisch",fr:"Chair de crabe",raw:"images/fish_raw/kaboria_lahm_raw.jpg",cooked:[
        {m:"مشوي",i:"images/fish_cooked/kaboria_lahm_mashwy.jpg"}
    ],nutrition:"بروتين20جم • سعرات95"},

    {id:15,cat:"fish",filters:"maqly mashwy",name:"سبيط",en:"Cuttlefish",zh:"墨鱼",es:"Sepia",de:"Tintenfisch",fr:"Seiche",raw:"images/fish_raw/spit_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/spit_maqly.jpg"},
        {m:"مشوي",i:"images/fish_cooked/spit_mashwy.jpg"}
    ],nutrition:"بروتين25جم • سعرات140"},

    {id:16,cat:"fish",filters:"maqly",name:"لوت",en:"Monkfish",zh:"安康鱼",es:"Rape",de:"Seeteufel",fr:"Baudroie",raw:"images/fish_raw/loot_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/loot_maqly.jpg"}
    ],nutrition:"بروتين28جم • سعرات160"},

    {id:17,cat:"fish",filters:"maqly",name:"ثعابين",en:"Eels",zh:"鳗鱼",es:"Anguilas",de:"Aale",fr:"Anguilles",raw:"images/fish_raw/thaaban_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/thaaban_maqly.jpg"}
    ],nutrition:"بروتين23جم • سعرات180"},

    {id:18,cat:"fish",filters:"maqly",name:"رنجة",en:"Herring",zh:"鲱鱼",es:"Arenque",de:"Hering",fr:"Hareng",raw:"images/fish_raw/ranja_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/ranja_maqly.jpg"}
    ],nutrition:"بروتين22جم • سعرات175"},

    {id:19,cat:"fish",filters:"maqly",name:"سهليه",en:"Sahlia Fish",zh:"萨赫利亚鱼",es:"Pez Sahlia",de:"Sahlia-Fisch",fr:"Poisson Sahlia",raw:"images/fish_raw/sahlia_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/sahlia_maqly.jpg"}
    ],nutrition:"بروتين20جم • سعرات115"},

    {id:20,cat:"fish",filters:"maqly",name:"سمك شريفة",en:"Sharifa Fish",zh:"谢里法鱼",es:"Pez Sharifa",de:"Sharifa-Fisch",fr:"Poisson Sharifa",raw:"images/fish_raw/sharifa_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fish_cooked/sharifa_maqly.jpg"}
    ],nutrition:"بروتين22جم • سعرات120"},

    // ====================== الجمبري (3 أطباق) ======================
    {id:21,cat:"shrimp",filters:"maqly",name:"جمبري لحم مقلي",en:"Fried Shrimp Meat",zh:"炸虾肉",es:"Carne de camarón frito",de:"Gebratenes Garnelenfleisch",fr:"Chair de crevette frite",raw:"images/shrimp/shrimp_lahm_raw.jpg",cooked:[
        {m:"مقلي",i:"images/shrimp/shrimp_lahm_maqly.jpg"}
    ],nutrition:"بروتين24جم • سعرات99"},

    {id:22,cat:"shrimp",filters:"mashwy",name:"جمبري لحم مشوي",en:"Grilled Shrimp Meat",zh:"烤虾肉",es:"Carne de camarón a la plancha",de:"Gegrilltes Garnelenfleisch",fr:"Chair de crevette grillée",raw:"images/shrimp/shrimp_lahm_raw.jpg",cooked:[
        {m:"مشوي",i:"images/shrimp/shrimp_lahm_mashwy.jpg"}
    ],nutrition:"بروتين24جم • سعرات99"},

    {id:23,cat:"shrimp",filters:"maqly",name:"جمبري قشر",en:"Shell-on Shrimp",zh:"带壳虾",es:"Camarón con cáscara",de:"Garnelen mit Schale",fr:"Crevette avec coquille",raw:"images/shrimp/shrimp_qeshr_raw.jpg",cooked:[
        {m:"مقلي",i:"images/shrimp/shrimp_qeshr_maqly.jpg"}
    ],nutrition:"بروتين22جم • سعرات95"},

    // ====================== الفيليه (3 أطباق) ======================
    {id:24,cat:"fillet",filters:"maqly",name:"فيليه مقلي",en:"Fried Fillet",zh:"炸鱼柳",es:"Filete frito",de:"Gebratenes Filet",fr:"Filet frit",raw:"images/fillet/fillet_maqly_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fillet/fillet_maqly.jpg"}
    ],nutrition:"بروتين30جم • سعرات110"},

    {id:25,cat:"fillet",filters:"mashwy",name:"فيليه مشوي",en:"Grilled Fillet",zh:"烤鱼柳",es:"Filete a la plancha",de:"Gegrilltes Filet",fr:"Filet grillé",raw:"images/fillet/fillet_mashwy_raw.jpg",cooked:[
        {m:"مشوي",i:"images/fillet/fillet_mashwy.jpg"}
    ],nutrition:"بروتين30جم • سعرات120"},

    {id:26,cat:"fillet",filters:"maqly",name:"فيليه قشر بياض",en:"White Skin Fillet",zh:"白皮鱼柳",es:"Filete piel blanca",de:"Weißhautfilet",fr:"Filet peau blanche",raw:"images/fillet/fillet_qeshr_bayad_raw.jpg",cooked:[
        {m:"مقلي",i:"images/fillet/fillet_qeshr_bayad_maqly.jpg"}
    ],nutrition:"بروتين30جم • سعرات110"},

    // ====================== الكفتة والوجبات (4 أطباق) ======================
    {id:27,cat:"meals",filters:"maqly",name:"كفتة جمبري",en:"Shrimp Kofta",zh:"虾肉串",es:"Kofta de camarón",de:"Garnelen-Kofta",fr:"Kofta de crevette",raw:"images/meals/kofta_shrimp_raw.jpg",cooked:[
        {m:"مقلي",i:"images/meals/kofta_shrimp_maqly.jpg"}
    ],nutrition:"بروتين25جم • سعرات130"},

    {id:28,cat:"meals",name:"وجبة مشكل مشوي",en:"Mixed Grilled Meal",zh:"混合烤套餐",es:"Comida mixta a la plancha",de:"Gemischte gegrillte Mahlzeit",fr:"Repas mixte grillé",raw:"images/meals/meal_mixed_grilled.jpg",cooked:[
        {m:"جمبري + فيليه + سبيط + كابوريا",i:"images/meals/meal_mixed_grilled_cooked.jpg"}
    ],nutrition:"بروتين35جم • سعرات280"},

    {id:29,cat:"meals",name:"وجبة مكس",en:"Mix Meal",zh:"混合套餐",es:"Comida mixta",de:"Mix-Mahlzeit",fr:"Repas mixte",raw:"images/meals/meal_miks.jpg",cooked:[
        {m:"جمبري + فيليه",i:"images/meals/meal_miks_cooked.jpg"}
    ],nutrition:"بروتين28جم • سعرات200"},

    {id:30,cat:"meals",name:"وجبة سوبر",en:"Super Meal",zh:"超级套餐",es:"Comida Súper",de:"Super Mahlzeit",fr:"Repas Super",raw:"images/meals/meal_super.jpg",cooked:[
        {m:"جمبري + فيليه + سبيط أو كفتة",i:"images/meals/meal_super_cooked.jpg"}
    ],nutrition:"بروتين35جم • سعرات300"},

    // ====================== الأرز (6 أطباق) ======================
    {id:31,cat:"rice",name:"أرز جمبري مشوي",en:"Grilled Shrimp Rice",zh:"烤虾饭",es:"Arroz con camarón a la plancha",de:"Gegrillter Garnelenreis",fr:"Riz aux crevettes grillées",raw:"images/rice/shrimp_rice_raw.jpg",cooked:[
        {m:"مشوي",i:"images/rice/shrimp_rice_grilled.jpg"}
    ],nutrition:"بروتين15جم • سعرات250"},

    {id:32,cat:"rice",name:"أرز سي فود",en:"Seafood Rice",zh:"海鲜饭",es:"Arroz con mariscos",de:"Meeresfrüchte-Reis",fr:"Riz aux fruits de mer",raw:"images/rice/rice_seafood_raw.jpg",cooked:[
        {m:"مكون من جمبري + سبيط + فيليه + كابوريا",i:"images/rice/rice_seafood_cooked.jpg"}
    ],nutrition:"بروتين20جم • سعرات280"},

    {id:33,cat:"rice",name:"أرز سادة",en:"Plain Rice",zh:"白米饭",es:"Arroz simple",de:"Einfacher Reis",fr:"Riz nature",raw:"images/rice/plain_rice_raw.jpg",cooked:[
        {m:"سادة",i:"images/rice/plain_rice_cooked.jpg"}
    ],nutrition:"بروتين2جم • سعرات200"},

    {id:34,cat:"rice",filters:"maqly mashwy",name:"أرز فيليه مقلي/مشوي",en:"Fillet Rice Fried/Grilled",zh:"炸/烤鱼柳饭",es:"Arroz filete frito/a la plancha",de:"Filet-Reis gebraten/gegrillt",fr:"Riz filet frit/grillé",raw:"images/rice/fillet_rice_raw.jpg",cooked:[
        {m:"مقلي",i:"images/rice/fillet_rice_fried.jpg"},
        {m:"مشوي",i:"images/rice/fillet_rice_grilled.jpg"}
    ],nutrition:"بروتين22جم • سعرات260"},

    {id:35,cat:"rice",name:"أرز سبيط",en:"Cuttlefish Rice",zh:"墨鱼饭",es:"Arroz con sepia",de:"Tintenfisch-Reis",fr:"Riz à la seiche",raw:"images/rice/squid_rice_raw.jpg",cooked:[
        {m:"سبيط",i:"images/rice/squid_rice_cooked.jpg"}
    ],nutrition:"بروتين18جم • سعرات240"},

    {id:36,cat:"rice",name:"أرز جمبري",en:"Shrimp Rice",zh:"虾饭",es:"Arroz con camarón",de:"Garnelenreis",fr:"Riz aux crevettes",raw:"images/rice/shrimp_rice_plain_raw.jpg",cooked:[
        {m:"جمبري",i:"images/rice/shrimp_rice_plain_cooked.jpg"}
    ],nutrition:"بروتين15جم • سعرات250"},

    // ====================== الطواجن (3 أطباق) ======================
    {id:37,cat:"tajine",name:"طاجن سي فود",en:"Seafood Tagine",zh:"海鲜炖锅",es:"Tajín de mariscos",de:"Meeresfrüchte-Tajine",fr:"Tajine aux fruits de mer",raw:"images/tajines/tajin_seafood_raw.jpg",cooked:[
        {m:"جمبري + فيليه + سبيط + كابوريا",i:"images/tajines/tajin_seafood_cooked.jpg"}
    ],nutrition:"بروتين32جم • سعرات290"},

    {id:38,cat:"tajine",name:"طاجن مكرونة مخصوص",en:"Special Pasta Tagine",zh:"特色意面炖锅",es:"Tajín de pasta especial",de:"Spezielle Pasta-Tajine",fr:"Tajine de pâtes spéciale",raw:"images/tajines/tajin_pasta_raw.jpg",cooked:[
        {m:"جمبري + سبيط",i:"images/tajines/tajin_pasta_cooked.jpg"}
    ],nutrition:"بروتين25جم • سعرات320"},

    {id:39,cat:"tajine",name:"طاجن أبو قير",en:"Abu Qir Tagine",zh:"阿布古尔炖锅",es:"Tajín Abu Qir",de:"Abu-Qir-Tajine",fr:"Tajine Abu Qir",raw:"images/tajines/tajin_abu_qir_raw.jpg",cooked:[
        {m:"جمبري + سبيط + بيض سبيط + بطارخ",i:"images/tajines/tajin_abu_qir_cooked.jpg"}
    ],nutrition:"بروتين38جم • سعرات350"},

    // ====================== المكرونة والشوربات (9 أطباق) ======================
    {id:40,cat:"pasta",name:"طاجن مكرونة سي فود",en:"Seafood Pasta Tagine",zh:"海鲜意面炖锅",es:"Tajín de pasta con mariscos",de:"Meeresfrüchte-Pasta-Tajine",fr:"Tajine de pâtes fruits de mer",raw:"images/pasta/pasta_seafood_raw.jpg",cooked:[
        {m:"سي فود",i:"images/pasta/pasta_seafood_cooked.jpg"}
    ],nutrition:"بروتين28جم • سعرات310"},

    {id:41,cat:"pasta",name:"مكرونة جمبري فقط",en:"Shrimp Pasta Only",zh:"虾意面",es:"Pasta de camarón solamente",de:"Nur Garnelen-Pasta",fr:"Pâtes crevettes seulement",raw:"images/pasta/pasta_shrimp_raw.jpg",cooked:[
        {m:"جمبري",i:"images/pasta/pasta_shrimp_cooked.jpg"}
    ],nutrition:"بروتين22جم • سعرات280"},

    {id:42,cat:"soup",name:"شوربة سي فود مخلي",en:"Mixed Seafood Soup",zh:"混合海鲜汤",es:"Sopa de mariscos mixtos",de:"Gemischte Meeresfrüchte-Suppe",fr:"Soupe fruits de mer mixtes",raw:"images/soups/soup_seafood_mixed_raw.jpg",cooked:[
        {m:"مخلي",i:"images/soups/soup_seafood_mixed.jpg"}
    ],nutrition:"بروتين18جم • سعرات120"},

    {id:43,cat:"soup",name:"شوربة عظم",en:"Bone Broth Soup",zh:"骨汤",es:"Sopa de hueso",de:"Knochenbrühe",fr:"Soupe aux os",raw:"images/soups/soup_bone_raw.jpg",cooked:[
        {m:"عظم",i:"images/soups/soup_bone.jpg"}
    ],nutrition:"بروتين12جم • سعرات80"},

    {id:44,cat:"soup",name:"شوربة جمبري فقط",en:"Shrimp Soup",zh:"虾汤",es:"Sopa de camarón",de:"Garnelen-Suppe",fr:"Soupe aux crevettes",raw:"images/soups/soup_shrimp_raw.jpg",cooked:[
        {m:"جمبري",i:"images/soups/soup_shrimp.jpg"}
    ],nutrition:"بروتين16جم • سعرات100"},

    {id:45,cat:"soup",name:"شوربة سادة",en:"Plain Soup",zh:"清汤",es:"Sopa simple",de:"Einfache Suppe",fr:"Soupe nature",raw:"images/soups/soup_plain_raw.jpg",cooked:[
        {m:"سادة",i:"images/soups/soup_plain.jpg"}
    ],nutrition:"بروتين5جم • سعرات60"},

    {id:46,cat:"soup",name:"شوربة جمبري وسبيط فقط",en:"Shrimp & Cuttlefish Soup",zh:"虾与乌贼汤",es:"Sopa de camarón y sepia",de:"Garnelen- & Tintenfisch-Suppe",fr:"Soupe crevette & seiche",raw:"images/soups/soup_shrimp_squid_raw.jpg",cooked:[
        {m:"جمبري وسبيط",i:"images/soups/soup_shrimp_squid.jpg"}
    ],nutrition:"بروتين20جم • سعرات140"},

    // ====================== السندوتشات (6 أطباق) ======================
    {id:47,cat:"sandwich",filters:"maqly",name:"سندوتش جمبري",en:"Shrimp Sandwich",zh:"虾三明治",es:"Sándwich de camarón",de:"Garnelen-Sandwich",fr:"Sandwich aux crevettes",raw:"images/sandwiches/sandwich_shrimp_placeholder.jpg",cooked:[
        {m:"مقلي",i:"images/sandwiches/sandwich_shrimp_cooked.jpg"}
    ],nutrition:"بروتين18جم • سعرات220"},

    {id:48,cat:"sandwich",filters:"maqly",name:"سندوتش فيليه",en:"Fillet Sandwich",zh:"鱼柳三明治",es:"Sándwich de filete",de:"Filet-Sandwich",fr:"Sandwich au filet",raw:"images/sandwiches/sandwich_fillet_placeholder.jpg",cooked:[
        {m:"مقلي",i:"images/sandwiches/sandwich_fillet_cooked.jpg"}
    ],nutrition:"بروتين20جم • سعرات240"},

    {id:49,cat:"sandwich",filters:"maqly",name:"سندوتش سبيط",en:"Cuttlefish Sandwich",zh:"乌贼三明治",es:"Sándwich de sepia",de:"Tintenfisch-Sandwich",fr:"Sandwich à la seiche",raw:"images/sandwiches/sandwich_squid_placeholder.jpg",cooked:[
        {m:"مقلي",i:"images/sandwiches/sandwich_squid_cooked.jpg"}
    ],nutrition:"بروتين19جم • سعرات230"},

    {id:50,cat:"sandwich",filters:"maqly",name:"سندوتش كفتة",en:"Kofta Sandwich",zh:"肉串三明治",es:"Sándwich de kofta",de:"Kofta-Sandwich",fr:"Sandwich kofta",raw:"images/sandwiches/sandwich_kofta_placeholder.jpg",cooked:[
        {m:"مقلي",i:"images/sandwiches/sandwich_kofta_cooked.jpg"}
    ],nutrition:"بروتين22جم • سعرات260"},

    {id:51,cat:"sandwich",filters:"maqly mashwy",name:"سندوتش مكس مقلي/مشوي",en:"Mixed Sandwich Fried/Grilled",zh:"混合炸/烤三明治",es:"Sándwich mixto frito/a la plancha",de:"Gemischtes Sandwich gebraten/gegrillt",fr:"Sandwich mixte frit/grillé",raw:"images/sandwiches/sandwich_miks_placeholder.jpg",cooked:[
        {m:"جمبري + فيليه",i:"images/sandwiches/sandwich_miks_cooked.jpg"}
    ],nutrition:"بروتين24جم • سعرات270"},

    {id:52,cat:"sandwich",name:"كابوريا مشوي",en:"Grilled Crab",zh:"烤螃蟹",es:"Cangrejo a la plancha",de:"Gegrillte Krabbe",fr:"Crabe grillé",raw:"images/sandwiches/kaboria_mashwy_raw.jpg",cooked:[
        {m:"مشوي",i:"images/sandwiches/kaboria_mashwy_cooked.jpg"}
    ],nutrition:"بروتين18جم • سعرات150"},

    // ====================== المقبلات والسلطات (11 طبق) ======================
    {id:53,cat:"salad",name:"ملوخية",en:"Molokhia",zh:"秋葵",es:"Malva",de:"Melokchia",fr:"Molokhia",raw:"images/salads/molokhia_raw.jpg",cooked:[
        {m:"ملوخية",i:"images/salads/molokhia_cooked.jpg"}
    ],nutrition:"بروتين8جم • سعرات70"},

    {id:54,cat:"salad",name:"فته",en:"Feta Salad",zh:"法塔",es:"Feta",de:"Feta",fr:"Féta",raw:"images/salads/feta_raw.jpg",cooked:[
        {m:"فته",i:"images/salads/feta_cooked.jpg"}
    ],nutrition:"بروتين10جم • سعرات150"},

    {id:55,cat:"salad",name:"سلطة خضراء",en:"Green Salad",zh:"绿色沙拉",es:"Ensalada verde",de:"Grüner Salat",fr:"Salade verte",raw:"images/salads/green_salad_raw.jpg",cooked:[
        {m:"خضراء",i:"images/salads/green_salad.jpg"}
    ],nutrition:"بروتين3جم • سعرات40"},

    {id:56,cat:"salad",name:"سلطة بتنجان",en:"Eggplant Salad",zh:"茄子沙拉",es:"Ensalada de berenjena",de:"Auberginen-Salat",fr:"Salade d'aubergine",raw:"images/salads/eggplant_salad_raw.jpg",cooked:[
        {m:"بتنجان",i:"images/salads/eggplant_salad.jpg"}
    ],nutrition:"بروتين4جم • سعرات60"},

    {id:57,cat:"salad",name:"سلطة طحينة",en:"Tahini Salad",zh:"芝麻酱沙拉",es:"Ensalada de tahini",de:"Tahini-Salat",fr:"Salade tahini",raw:"images/salads/tahini_salad_raw.jpg",cooked:[
        {m:"طحينة",i:"images/salads/tahini_salad.jpg"}
    ],nutrition:"بروتين5جم • سعرات80"},

    {id:58,cat:"salad",name:"سلطة غنوج",en:"Baba Ghanoush",zh:"烤茄子泥",es:"Baba Ganoush",de:"Baba Ghanoush",fr:"Baba Ghanouj",raw:"images/salads/ghanoush_raw.jpg",cooked:[
        {m:"غنوج",i:"images/salads/ghanoush.jpg"}
    ],nutrition:"بروتين6جم • سعرات90"},

    {id:59,cat:"salad",name:"سلطة طماطم متبلة",en:"Seasoned Tomato Salad",zh:"腌番茄沙拉",es:"Ensalada de tomate sazonada",de:"Würziger Tomatensalat",fr:"Salade de tomate assaisonnée",raw:"images/salads/tomato_salad_raw.jpg",cooked:[
        {m:"طماطم متبلة",i:"images/salads/tomato_salad.jpg"}
    ],nutrition:"بروتين2جم • سعرات35"},

    {id:60,cat:"salad",name:"سلطة رنجة",en:"Herring Salad",zh:"鲱鱼沙拉",es:"Ensalada de arenque",de:"Heringssalat",fr:"Salade de hareng",raw:"images/salads/herring_salad_raw.jpg",cooked:[
        {m:"رنجة",i:"images/salads/herring_salad.jpg"}
    ],nutrition:"بروتين18جم • سعرات140"},

    {id:61,cat:"salad",name:"سلطة خيار مخلل",en:"Pickled Cucumber Salad",zh:"腌黄瓜沙拉",es:"Ensalada de pepino encurtido",de:"Eingelegter Gurkensalat",fr:"Salade de concombre mariné",raw:"images/salads/cucumber_pickled_raw.jpg",cooked:[
        {m:"خيار مخلل",i:"images/salads/cucumber_pickled.jpg"}
    ],nutrition:"بروتين1جم • سعرات20"},

    {id:62,cat:"salad",name:"بيض سبيط",en:"Squid Eggs",zh:"鿿鱼蛋",es:"Huevos de calamar",de:"Tintenfisch-Eier",fr:"Œufs de seiche",raw:"images/salads/squid_eggs_raw.jpg",cooked:[
        {m:"بيض سبيط",i:"images/salads/squid_eggs.jpg"}
    ],nutrition:"بروتين26جم • سعرات160"},

    {id:63,cat:"salad",name:"جندوفلي",en:"Gandofly",zh:"甘多弗利",es:"Gandofly",de:"Gandofly",fr:"Gandofly",raw:"images/salads/gandofly_raw.jpg",cooked:[
        {m:"جندوفلي",i:"images/salads/gandofly.jpg"}
    ],nutrition:"بروتين12جم • سعرات200"},

    // ====================== الأطباق الإضافية (4 أطباق) ======================
    {id:64,cat:"special",name:"استاكوزا",en:"Lobster",zh:"龙虾",es:"Langosta",de:"Hummer",fr:"Homard",raw:"images/special/lobster_raw.jpg",cooked:[
        {m:"مشوي",i:"images/special/lobster_grilled.jpg"}
    ],nutrition:"بروتين22جم • سعرات130"},

    {id:65,cat:"special",name:"موسي",en:"Mussels",zh:"贻贝",es:"Mejillones",de:"Muscheln",fr:"Moules",raw:"images/special/moussy_raw.jpg",cooked:[
        {m:"مشوي",i:"images/special/moussy_grilled.jpg"}
    ],nutrition:"بروتين20جم • سعرات100"},

    {id:66,cat:"special",name:"دراك",en:"Drake Fish",zh:"公鸭鱼",es:"Pez Drake",de:"Drake-Fisch",fr:"Poisson Drake",raw:"images/special/drak_raw.jpg",cooked:[
        {m:"مقلي",i:"images/special/drak_fried.jpg"}
    ],nutrition:"بروتين23جم • سعرات125"},

    {id:67,cat:"special",name:"كيلو مشكل مشوي",en:"Kilo Mixed Grilled",zh:"混合烤一公斤",es:"Kilo mixto a la plancha",de:"Kilo gemischter gegrillter Fisch",fr:"Kilo mixte grillé",raw:"images/special/kilo_mixed_raw.jpg",cooked:[
        {m:"فيليه + جمبري + سبيط + كابوريا",i:"images/special/kilo_mixed_grilled.jpg"}
    ],nutrition:"بروتين40جم • سعرات400"}
];
