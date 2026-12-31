// Datos del juego Arma tu plato — SMAE 5a ed., Tabla 2 + porciones caseras.
// Fotos: Openverse (Flickr, licencias abiertas).
const PLATO_ALIMENTOS = [
 {
  "n": "Pechuga de pollo",
  "g": "proteina",
  "porcion": "¼ de taza · 30 g",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/3386/5773575039_9503e642a7_b.jpg",
  "foto_titulo": "sin resultados"
 },
 {
  "n": "Pescado blanco",
  "g": "proteina",
  "porcion": "½ taza · 30 g",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/7206/6774081038_1633499fda.jpg",
  "foto_titulo": "Pan Grilled Fish Fillet on Kare-Kare Sauce @ Cafe Juanita"
 },
 {
  "n": "Atún en agua",
  "g": "proteina",
  "porcion": "⅓ de lata · 30 g",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/5252/5479847616_6ed3cdb6df_b.jpg",
  "foto_titulo": "Ceviche de Atun / Canned Tuna Ceviche"
 },
 {
  "n": "Atún fresco",
  "g": "proteina",
  "porcion": "¼ de taza",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/4/5029091_97346fc97b_m.jpg",
  "foto_titulo": "charred tuna steak with asparagus"
 },
 {
  "n": "Claras de huevo",
  "g": "proteina",
  "porcion": "2 claras · 66 g",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/3277/2862928062_b9351549f0_b.jpg",
  "foto_titulo": "Scrambled Egg Whites"
 },
 {
  "n": "Queso cottage",
  "g": "proteina",
  "porcion": "3 cucharadas · 60 g",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://upload.wikimedia.org/wikipedia/commons/1/16/Cottagecheese200px.jpg",
  "foto_titulo": "Cottage cheese in a bowl"
 },
 {
  "n": "Pechuga de pavo",
  "g": "proteina",
  "porcion": "2 rebanadas · 30 g",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/3834/8856178134_8a72109be1_b.jpg",
  "foto_titulo": "Sliced Turkey Dinner, Mashed Potatoes, Gravy, Green Beans"
 },
 {
  "n": "Camarón cocido",
  "g": "proteina",
  "porcion": "30 g",
  "kcal": 40,
  "prot": 7,
  "grasa": 1,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/8391/8460777550_54126c3132_b.jpg",
  "foto_titulo": "Cooked Shrimp"
 },
 {
  "n": "Salmón",
  "g": "proteina",
  "porcion": "¼ de taza · 30 g",
  "kcal": 55,
  "prot": 7,
  "grasa": 3,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/82/236209626_60c3d94d2c_b.jpg",
  "foto_titulo": "Grilled salmon fillets"
 },
 {
  "n": "Jamón de pavo",
  "g": "proteina",
  "porcion": "2 rebanadas · 40 g",
  "kcal": 55,
  "prot": 7,
  "grasa": 3,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/2714/4100349868_4d3cec9bc9_b.jpg",
  "foto_titulo": "Turkey ham with vegetables"
 },
 {
  "n": "Queso panela",
  "g": "proteina",
  "porcion": "3 cubos · 30 g",
  "kcal": 55,
  "prot": 7,
  "grasa": 3,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/WikiCheese_-_Queso_Panela_01.jpg/1280px-WikiCheese_-_Queso_Panela_01.jpg",
  "foto_titulo": "WikiCheese - Queso Panela 01.jpg"
 },
 {
  "n": "Pierna de pollo",
  "g": "proteina",
  "porcion": "½ pieza · 30 g",
  "kcal": 55,
  "prot": 7,
  "grasa": 3,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/4014/4255397521_34b4b00827_b.jpg",
  "foto_titulo": "Baked Chicken Drumsticks"
 },
 {
  "n": "Bistec de res",
  "g": "proteina",
  "porcion": "30 g",
  "kcal": 55,
  "prot": 7,
  "grasa": 3,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/40/121175433_5ffee12041.jpg",
  "foto_titulo": "Beef steak & Shrimp combo"
 },
 {
  "n": "Sardina en jitomate",
  "g": "proteina",
  "porcion": "35 g",
  "kcal": 55,
  "prot": 7,
  "grasa": 3,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Sardines_in_olive_oil_%26_tomato_sauce.JPG/1280px-Sardines_in_olive_oil_%26_tomato_sauce.JPG",
  "foto_titulo": "Sardines in olive oil & tomato sauce.JPG"
 },
 {
  "n": "Huevo entero",
  "g": "proteina",
  "porcion": "1 pieza · 50 g",
  "kcal": 75,
  "prot": 7,
  "grasa": 5,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/8253/8749857318_533678fc8b_b.jpg",
  "foto_titulo": "Cooling oven prepared 'boiled' eggs"
 },
 {
  "n": "Muslo de pollo",
  "g": "proteina",
  "porcion": "½ pieza",
  "kcal": 75,
  "prot": 7,
  "grasa": 5,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/2484/3577271377_527c34d4e9_b.jpg",
  "foto_titulo": "BBQ Chicken Thigh on Rice - Ling BBQ AUD8 - by Julia"
 },
 {
  "n": "Requesón",
  "g": "proteina",
  "porcion": "3 cucharadas",
  "kcal": 55,
  "prot": 7,
  "grasa": 3,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Ricotta_fresca_%28Wiki_Loves_Sicilia%29.jpg/1280px-Ricotta_fresca_%28Wiki_Loves_Sicilia%29.jpg",
  "foto_titulo": "Ricotta fresca"
 },
 {
  "n": "Tortilla de maíz",
  "g": "carbohidrato",
  "porcion": "1 pieza · 30 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/51/151010202_ea90f701b5_b.jpg",
  "foto_titulo": "corn tortillas"
 },
 {
  "n": "Arroz cocido",
  "g": "carbohidrato",
  "porcion": "¼ de taza",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://upload.wikimedia.org/wikipedia/commons/7/77/Steamed_rice_in_bowl_01.jpg",
  "foto_titulo": "Steamed rice in bowl 01"
 },
 {
  "n": "Avena cocida",
  "g": "carbohidrato",
  "porcion": "¾ de taza",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/6131/5962793054_ecb1b84aab.jpg",
  "foto_titulo": "Creamy Vanilla Porridge With Brown Sugar Apples"
 },
 {
  "n": "Papa cocida",
  "g": "carbohidrato",
  "porcion": "½ pieza · 85 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://upload.wikimedia.org/wikipedia/commons/8/81/Boiled%2C_floury_potatoes_%285299865427%29.jpg",
  "foto_titulo": "Boiled, floury potatoes"
 },
 {
  "n": "Elote cocido",
  "g": "carbohidrato",
  "porcion": "1 pieza",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/3584/3683104066_9521cde3cc_b.jpg",
  "foto_titulo": "Corn on the Cob"
 },
 {
  "n": "Espagueti cocido",
  "g": "carbohidrato",
  "porcion": "⅓ de taza · 50 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Cooked_spaghetti.jpg",
  "foto_titulo": "Cooked spaghetti"
 },
 {
  "n": "Pan de caja integral",
  "g": "carbohidrato",
  "porcion": "1 rebanada · 30 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/4150/5056640916_486855c00d_b.jpg",
  "foto_titulo": "Vegan No Knead Whole Wheat Bread Sliced"
 },
 {
  "n": "Quinua cocida",
  "g": "carbohidrato",
  "porcion": "⅓ de taza · 60 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/8446/7846458390_b6b1fe48f5_b.jpg",
  "foto_titulo": "Confetti quinoa"
 },
 {
  "n": "Camote cocido",
  "g": "carbohidrato",
  "porcion": "½ pieza · 75 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/5208/5230976984_3b31308ab6_b.jpg",
  "foto_titulo": "Cooked Sweet Potatoes"
 },
 {
  "n": "Bolillo",
  "g": "carbohidrato",
  "porcion": "½ pieza · 30 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/5077/5868807946_5eb2ce923b_b.jpg",
  "foto_titulo": "Italian Bread Rolls, Homemade"
 },
 {
  "n": "Amaranto",
  "g": "carbohidrato",
  "porcion": "¾ de taza",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/158/411886627_d10a1693d1_b.jpg",
  "foto_titulo": "popped amaranth"
 },
 {
  "n": "Palomitas naturales",
  "g": "carbohidrato",
  "porcion": "2½ tazas · 20 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/2742/4057737488_0aefb6a117_b.jpg",
  "foto_titulo": "Popcorn"
 },
 {
  "n": "Tostadas horneadas",
  "g": "carbohidrato",
  "porcion": "2 piezas · 24 g",
  "kcal": 70,
  "prot": 2,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/4079/4798347733_712d7f8c33_b.jpg",
  "foto_titulo": "Lentil spread / Tostadas de arroz con paté de lentejas"
 },
 {
  "n": "Frijoles",
  "g": "carbohidrato",
  "porcion": "½ taza · 86 g",
  "kcal": 120,
  "prot": 8,
  "grasa": 1,
  "hc": 20,
  "hc_eq": 1.3,
  "foto": "https://live.staticflickr.com/8298/7973450954_a4a517f2a9_b.jpg",
  "foto_titulo": "Cooked beans"
 },
 {
  "n": "Lentejas",
  "g": "carbohidrato",
  "porcion": "½ taza · 99 g",
  "kcal": 120,
  "prot": 8,
  "grasa": 1,
  "hc": 20,
  "hc_eq": 1.3,
  "foto": "https://live.staticflickr.com/7198/6858972746_5bb3a58cb1_b.jpg",
  "foto_titulo": "14. cooked lentils"
 },
 {
  "n": "Garbanzos",
  "g": "carbohidrato",
  "porcion": "½ taza · 82 g",
  "kcal": 120,
  "prot": 8,
  "grasa": 1,
  "hc": 20,
  "hc_eq": 1.3,
  "foto": "https://live.staticflickr.com/5055/5472936303_6c855d7a6d_b.jpg",
  "foto_titulo": "Slow Cooked Chickpeas"
 },
 {
  "n": "Habas",
  "g": "carbohidrato",
  "porcion": "½ taza · 85 g",
  "kcal": 120,
  "prot": 8,
  "grasa": 1,
  "hc": 20,
  "hc_eq": 1.3,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Cooked_Fava_beans.jpg/1280px-Cooked_Fava_beans.jpg",
  "foto_titulo": "Cooked Fava beans.jpg"
 },
 {
  "n": "Aguacate",
  "g": "grasa",
  "porcion": "¼ de pieza",
  "kcal": 45,
  "prot": 0,
  "grasa": 5,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/65535/49266149958_fc3ef0102d_b.jpg",
  "foto_titulo": "Hass avocado halves"
 },
 {
  "n": "Almendras",
  "g": "grasa",
  "porcion": "10 piezas · 12 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://live.staticflickr.com/5102/5605239684_ee76ba7f79_b.jpg",
  "foto_titulo": "Almonds"
 },
 {
  "n": "Nueces",
  "g": "grasa",
  "porcion": "5 mitades · 10 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1280px-Walnuts_-_whole_and_open_with_halved_kernel.jpg",
  "foto_titulo": "Walnuts - whole and open with halved kernel.jpg"
 },
 {
  "n": "Cacahuates",
  "g": "grasa",
  "porcion": "14 piezas · 10 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Peanuts_%28Arachis_hypogaea%29_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_peeled.jpg/1280px-Peanuts_%28Arachis_hypogaea%29_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_peeled.jpg",
  "foto_titulo": "Peanuts (Arachis hypogaea) - in shell, shell cracked open, shelled, peeled.jpg"
 },
 {
  "n": "Pepitas",
  "g": "grasa",
  "porcion": "1 cucharada · 10 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://live.staticflickr.com/4024/5129464808_57dc32e38c_b.jpg",
  "foto_titulo": "Roasted Pumpkin Seeds"
 },
 {
  "n": "Chía",
  "g": "grasa",
  "porcion": "1 cucharada · 12 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://live.staticflickr.com/3215/2987956519_fef4a26f20_b.jpg",
  "foto_titulo": "chia seeds"
 },
 {
  "n": "Crema de cacahuate",
  "g": "grasa",
  "porcion": "2 cucharaditas · 10 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://live.staticflickr.com/2040/1938674453_1f06fa4a5c_b.jpg",
  "foto_titulo": "Peanut Butter"
 },
 {
  "n": "Ajonjolí",
  "g": "grasa",
  "porcion": "1 cucharada · 9 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Sa_white_sesame_seeds.jpg/1280px-Sa_white_sesame_seeds.jpg",
  "foto_titulo": "Sa white sesame seeds.jpg"
 },
 {
  "n": "Pistaches",
  "g": "grasa",
  "porcion": "18 piezas · 12 g",
  "kcal": 70,
  "prot": 3,
  "grasa": 5,
  "hc": 3,
  "hc_eq": 0.2,
  "foto": "https://live.staticflickr.com/56/136837623_a561f4eaaa_b.jpg",
  "foto_titulo": "pistachio-nuts-in-bowl"
 },
 {
  "n": "Aceite de oliva",
  "g": "grasa",
  "porcion": "1 cucharadita · 5 ml",
  "kcal": 45,
  "prot": 0,
  "grasa": 5,
  "hc": 0,
  "hc_eq": 0.0,
  "foto": "https://live.staticflickr.com/8508/8483070413_5212d4822d_b.jpg",
  "foto_titulo": "Olive Oil"
 },
 {
  "n": "Brócoli cocido",
  "g": "verdura",
  "porcion": "½ taza · 78 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/5055/5478500913_a364fe642e_b.jpg",
  "foto_titulo": "Broccoli"
 },
 {
  "n": "Zanahoria",
  "g": "verdura",
  "porcion": "½ taza · 64 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/4083/5165403759_57de3c1450_b.jpg",
  "foto_titulo": "Carrots, Carrots and Carrots"
 },
 {
  "n": "Calabacita cocida",
  "g": "verdura",
  "porcion": "1 taza · 180 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/5062/5862977026_7408edb4f4_b.jpg",
  "foto_titulo": "Grilled zucchini"
 },
 {
  "n": "Espinaca cocida",
  "g": "verdura",
  "porcion": "½ taza · 90 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/2238/2128310714_a8654cdaa3_b.jpg",
  "foto_titulo": "Espinaca cocida salteada"
 },
 {
  "n": "Jitomate",
  "g": "verdura",
  "porcion": "1 pieza · 120 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/3043/2694720316_4693c8051a_b.jpg",
  "foto_titulo": "tomatoes"
 },
 {
  "n": "Lechuga",
  "g": "verdura",
  "porcion": "3 tazas · 140 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/3272/3010140038_93630997ae_b.jpg",
  "foto_titulo": "head of lettuce"
 },
 {
  "n": "Nopal cocido",
  "g": "verdura",
  "porcion": "1 taza · 150 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/3579/3829036499_a78507aa86_b.jpg",
  "foto_titulo": "Ensalada de Nopales"
 },
 {
  "n": "Pepino",
  "g": "verdura",
  "porcion": "1 taza · 104 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/1003/4730708709_fff4534973_b.jpg",
  "foto_titulo": "Cucumber!"
 },
 {
  "n": "Chayote cocido",
  "g": "verdura",
  "porcion": "½ taza · 80 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Chayote_1.jpg/1280px-Chayote_1.jpg",
  "foto_titulo": "Chayote 1.jpg"
 },
 {
  "n": "Coliflor cocida",
  "g": "verdura",
  "porcion": "¾ de taza · 93 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://upload.wikimedia.org/wikipedia/commons/d/df/Steamed_cauliflower_with_mustard_sauce%2C_vegan_%287159710615%29.jpg",
  "foto_titulo": "Steamed cauliflower with mustard sauce, vegan (7159710615).jpg"
 },
 {
  "n": "Ejotes cocidos",
  "g": "verdura",
  "porcion": "½ taza · 63 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/5560/14947740937_8d2a3f113b_b.jpg",
  "foto_titulo": "Green Beans"
 },
 {
  "n": "Champiñones",
  "g": "verdura",
  "porcion": "1 taza · 70 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/1/291082_288bfe364a_b.jpg",
  "foto_titulo": "Mushrooms"
 },
 {
  "n": "Pimiento morrón",
  "g": "verdura",
  "porcion": "½ taza · 75 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/4114/4783962793_3faa4051c3_b.jpg",
  "foto_titulo": "Bell Peppers"
 },
 {
  "n": "Cebolla",
  "g": "verdura",
  "porcion": "¼ de taza · 40 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Mixed_onions.jpg/1280px-Mixed_onions.jpg",
  "foto_titulo": "Mixed onions.jpg"
 },
 {
  "n": "Betabel cocido",
  "g": "verdura",
  "porcion": "¼ de taza · 43 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Beetroot_preparing_for_curry.jpg/1280px-Beetroot_preparing_for_curry.jpg",
  "foto_titulo": "Beetroot preparing for curry.jpg"
 },
 {
  "n": "Espárragos",
  "g": "verdura",
  "porcion": "6 piezas · 90 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/3084/2552865406_0f2739a78b_b.jpg",
  "foto_titulo": "Asparagus"
 },
 {
  "n": "Jícama",
  "g": "verdura",
  "porcion": "½ taza · 60 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/8217/8334175854_cd33b2e37a_b.jpg",
  "foto_titulo": "Jicama at supermarket"
 },
 {
  "n": "Acelga cocida",
  "g": "verdura",
  "porcion": "½ taza · 88 g",
  "kcal": 25,
  "prot": 2,
  "grasa": 0,
  "hc": 4,
  "hc_eq": 0.3,
  "foto": "https://live.staticflickr.com/3346/3449144412_22a6dcd42b_b.jpg",
  "foto_titulo": "acelga con patatas al jamón"
 },
 {
  "n": "Manzana",
  "g": "fruta",
  "porcion": "1 pieza chica · 110 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/8035/8074168006_dd24e474ac_b.jpg",
  "foto_titulo": "Apples"
 },
 {
  "n": "Plátano",
  "g": "fruta",
  "porcion": "½ pieza · 60 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/7013/6612824761_3f66a93c71_b.jpg",
  "foto_titulo": "Bananas (edited)"
 },
 {
  "n": "Naranja",
  "g": "fruta",
  "porcion": "1 pieza · 130 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/8813/16477263453_64c7056c32_b.jpg",
  "foto_titulo": "Orange fruit"
 },
 {
  "n": "Papaya",
  "g": "fruta",
  "porcion": "1 taza · 145 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Papaya_-_longitudinal_section.jpg/1280px-Papaya_-_longitudinal_section.jpg",
  "foto_titulo": "Papaya - longitudinal section.jpg"
 },
 {
  "n": "Mango",
  "g": "fruta",
  "porcion": "½ pieza · 100 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/1092/786837829_9afe06b8a3.jpg",
  "foto_titulo": "Mangoes"
 },
 {
  "n": "Fresas",
  "g": "fruta",
  "porcion": "1 taza",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/3603/3453868071_4b82dc96db_b.jpg",
  "foto_titulo": "Strawberries"
 },
 {
  "n": "Piña",
  "g": "fruta",
  "porcion": "½ taza",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/4102/4801048080_bb78aec138_b.jpg",
  "foto_titulo": "Pineapple Fruit"
 },
 {
  "n": "Sandía",
  "g": "fruta",
  "porcion": "2 tazas",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/6135/5966455913_c126c86a67_b.jpg",
  "foto_titulo": "watermelon slices"
 },
 {
  "n": "Melón",
  "g": "fruta",
  "porcion": "1 taza · 160 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/6076/6110301419_4815b2377d_b.jpg",
  "foto_titulo": "Cantaloupe: Problem Fruit"
 },
 {
  "n": "Pera",
  "g": "fruta",
  "porcion": "½ pieza · 90 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/4042/5075826879_d728c4d44c_b.jpg",
  "foto_titulo": "Apple and pear diversity... (la diversité des pommes et des poires)"
 },
 {
  "n": "Uvas",
  "g": "fruta",
  "porcion": "1 taza",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/8320/8012055848_0febb08b75_b.jpg",
  "foto_titulo": "Grapes"
 },
 {
  "n": "Kiwi",
  "g": "fruta",
  "porcion": "1½ piezas · 100 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/6012/5941766050_c251e9473b_b.jpg",
  "foto_titulo": "KIWI FRUIT"
 },
 {
  "n": "Guayaba",
  "g": "fruta",
  "porcion": "3 piezas",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/4010/4485581698_4579810423_b.jpg",
  "foto_titulo": "Guavas"
 },
 {
  "n": "Mandarina",
  "g": "fruta",
  "porcion": "2 piezas chicas · 115 g",
  "kcal": 60,
  "prot": 0,
  "grasa": 0,
  "hc": 15,
  "hc_eq": 1.0,
  "foto": "https://live.staticflickr.com/2456/4079430848_ac593bd582.jpg",
  "foto_titulo": "Satsuma Mandarin Orange 1105091912"
 }
];

// Platillos que se pueden armar con los alimentos del juego.
// "base": ingredientes que TODOS deben estar (cada entrada puede ser un
// nombre exacto o una lista de alternativas, de la que basta una).
// "extra": ingredientes que suman puntos si también están.
// Al evaluar, gana el platillo con mayor puntaje; en empate, el primero.
const PLATILLOS = [
 {
  "nombre": "Ceviche",
  "frase": "¡Tu platillo es un ceviche!",
  "nota": "Pescado con pepino, jitomate, cebolla, aguacate y tostadas. ¡Qué fresco!",
  "foto": "https://cookiguide.com/wp-content/uploads/2026/08/serving-ceviche-on-crisp-tostadas.webp",
  "fotoCarb": "Tostadas horneadas",
  "claves": ["ceviche"],
  "base": [["Pescado blanco", "Atún en agua", "Atún fresco", "Camarón cocido", "Salmón"], "Pepino", "Jitomate", "Cebolla"],
  "extra": ["Aguacate", "Tostadas horneadas"]
 },
 {
  "nombre": "Tacos",
  "frase": "¡Tu platillo son unos tacos!",
  "nota": "Tortilla, proteína, cebolla y verduras frescas.",
  "foto": "https://tastingtable.com/img/gallery/15-types-of-tacos-explained/tacos-de-pollo-1670427057.jpg",
  "fotoCarb": "Tortilla de maíz",
  "claves": ["taco", "tacos"],
  "base": ["Tortilla de maíz", ["Pechuga de pollo", "Bistec de res", "Pescado blanco", "Pierna de pollo", "Muslo de pollo"], "Cebolla"],
  "extra": ["Jitomate", "Aguacate", "Lechuga", "Pimiento morrón"]
 },
 {
  "nombre": "Ensalada con pollo",
  "frase": "¡Tu platillo es una ensalada con pollo!",
  "nota": "Lechuga, jitomate, pepino y pollo. Frescura total.",
  "foto": "https://i.blogs.es/9f5353/ensalada-pollo1/1366_2000.jpg",
  "fotoCarb": null,
  "claves": ["ensalada con pollo", "ensalada de pollo"],
  "base": ["Lechuga", "Jitomate", "Pepino", ["Pechuga de pollo", "Huevo entero"]],
  "extra": ["Zanahoria", "Aguacate", "Aceite de oliva", "Pimiento morrón", "Cebolla"]
 },
 {
  "nombre": "Pollo con arroz y verduras",
  "frase": "¡Tu platillo es pollo con arroz y verduras!",
  "nota": "Pollo, arroz y verduras: un clásico completo.",
  "foto": "https://quehagodecomer.com/wp-content/uploads/sites/22/2025/11/QueHagoDeComer_Arroz_Pollo_Verduras.jpg",
  "fotoCarb": "Arroz cocido",
  "claves": ["pollo con arroz", "arroz con pollo"],
  "base": ["Pechuga de pollo", "Arroz cocido", ["Brócoli cocido", "Zanahoria", "Calabacita cocida", "Ejotes cocidos", "Coliflor cocida"]],
  "extra": ["Champiñones", "Pimiento morrón", "Aceite de oliva", "Elote cocido"]
 },
 {
  "nombre": "Pescado con arroz",
  "frase": "¡Tu platillo es pescado con arroz!",
  "nota": "Pescado, arroz y ensalada fresca.",
  "foto": "https://www.arise-app.com/images/dishes/es/pescado-con-arroz-y-ensalada-oairi8.webp",
  "fotoCarb": "Arroz cocido",
  "claves": ["pescado con arroz", "arroz con pescado"],
  "base": [["Pescado blanco", "Salmón"], "Arroz cocido", ["Lechuga", "Jitomate", "Pepino"]],
  "extra": ["Aguacate", "Aceite de oliva", "Brócoli cocido", "Cebolla"]
 },
 {
  "nombre": "Huevos con nopales",
  "frase": "¡Tu platillo son huevos con nopales!",
  "nota": "Huevo, nopal asado y jitomate. ¡Qué desayuno!",
  "foto": "https://www.arise-app.com/images/dishes/es/huevos-a-la-mexicana-con-nopal-asado-1lp2le.webp",
  "fotoCarb": "Tortilla de maíz",
  "claves": ["huevos con nopales", "huevo con nopal", "huevos a la mexicana"],
  "base": ["Huevo entero", "Nopal cocido", "Jitomate"],
  "extra": ["Cebolla", "Pimiento morrón", "Tortilla de maíz", "Aguacate"]
 },
 {
  "nombre": "Frijoles con arroz",
  "frase": "¡Tu platillo son frijoles con arroz!",
  "nota": "Frijoles y arroz: proteína vegetal completa.",
  "foto": "https://teresasrecipes.com/images/88307bda-83ad-4a37-b5b0-6b61fbf0e223.jpg",
  "fotoCarb": ["Arroz cocido", "Frijoles"],
  "claves": ["frijoles con arroz", "arroz con frijoles"],
  "base": ["Frijoles", "Arroz cocido"],
  "extra": ["Jitomate", "Cebolla", "Aguacate", "Tortilla de maíz"]
 },
 {
  "nombre": "Sopa de lentejas",
  "frase": "¡Tu platillo es una sopa de lentejas!",
  "nota": "Lentejas con jitomate, cebolla y verduras.",
  "foto": "https://recetas.encolombia.com/wp-content/uploads/2026/02/sopa-de-lentejas-casera.jpg",
  "fotoCarb": "Lentejas",
  "claves": ["sopa de lentejas", "lentejas"],
  "base": ["Lentejas", "Jitomate", "Cebolla"],
  "extra": ["Zanahoria", "Espinaca cocida", "Papa cocida", "Acelga cocida"]
 },
 {
  "nombre": "Sándwich integral",
  "frase": "¡Tu platillo es un sándwich integral!",
  "nota": "Pan integral, pavo, lechuga, jitomate y aguacate.",
  "foto": "https://media.transformbypaula.com/wp-content/uploads/2024/05/pan-integral-con-pechuga-de-pavo-tomate-lechuga-y-aguacate--600x600.jpg",
  "fotoCarb": "Pan de caja integral",
  "claves": ["sandwich", "sandwich integral"],
  "base": ["Pan de caja integral", ["Pechuga de pavo", "Jamón de pavo", "Queso panela"], "Lechuga"],
  "extra": ["Jitomate", "Aguacate", "Pepino"]
 },
 {
  "nombre": "Pasta con verduras",
  "frase": "¡Tu platillo es pasta con verduras!",
  "nota": "Espagueti con champiñones y verduras.",
  "foto": "https://d36fw6y2wq3bat.cloudfront.net/recipes/espaguetis-con-champinones-y-esparragos/900/espaguetis-con-champinones-y-esparragos.jpg",
  "fotoCarb": "Espagueti cocido",
  "claves": ["pasta", "espagueti", "spaghetti"],
  "base": ["Espagueti cocido", ["Champiñones", "Brócoli cocido", "Pimiento morrón", "Calabacita cocida", "Espárragos"]],
  "extra": ["Aceite de oliva", "Jitomate", "Espinaca cocida"]
 },
 {
  "nombre": "Tostadas de atún",
  "frase": "¡Tu platillo son tostadas de atún!",
  "nota": "Tostadas con atún, guacamole, jitomate y cebolla.",
  "foto": "https://www.arise-app.com/images/dishes/es/tostadas-de-atun-y-guacamol-it3gso.webp",
  "fotoCarb": "Tostadas horneadas",
  "claves": ["tostadas de atun", "tostada de atun"],
  "base": ["Tostadas horneadas", "Atún en agua", "Jitomate", "Cebolla"],
  "extra": ["Aguacate", "Pepino", "Lechuga"]
 },
 {
  "nombre": "Ensalada de nopales",
  "frase": "¡Tu platillo es una ensalada de nopales!",
  "nota": "Nopal, jitomate y cebolla, bien fresca.",
  "foto": "https://thaicaliente.com/wp-content/uploads/2021/03/Nopales-3.webp",
  "fotoCarb": null,
  "claves": ["ensalada de nopales", "ensalada de nopal", "nopales"],
  "base": ["Nopal cocido", "Jitomate", "Cebolla"],
  "extra": ["Aguacate", "Queso panela", "Pepino"]
 },
 {
  "nombre": "Pollo con verduras",
  "frase": "¡Tu platillo es pollo con verduras!",
  "nota": "Pollo a la plancha con verduras.",
  "foto": "https://www.consum.es/sites/default/files/styles/ancho_contenido_1140_/public/images/hoycomemos/20225verduras-salt.jpg?itok=G-scK_kP",
  "fotoCarb": null,
  "claves": ["pollo con verduras", "pollo con verdura"],
  "base": ["Pechuga de pollo", ["Brócoli cocido", "Zanahoria", "Calabacita cocida", "Ejotes cocidos", "Coliflor cocida", "Espárragos"]],
  "extra": ["Champiñones", "Pimiento morrón", "Aceite de oliva", "Papa cocida"]
 },
 {
  "nombre": "Avena con fruta",
  "frase": "¡Tu platillo es avena con fruta!",
  "nota": "Avena con fruta fresca y semillas.",
  "foto": "https://www.arise-app.com/images/dishes/es/avena-con-platano-y-fresas-eh2ab.webp",
  "fotoCarb": "Avena cocida",
  "claves": ["avena", "avena con fruta"],
  "base": ["Avena cocida", ["Plátano", "Fresas", "Manzana", "Mango", "Piña", "Guayaba"]],
  "extra": ["Nueces", "Almendras", "Chía", "Kiwi"]
 }
];

// Familia de cada proteína del catálogo. Sirve para elegir la foto del
// respaldo por (proteína + carbohidrato): varias proteínas comparten la
// misma foto (por ejemplo, todas las de pollo usan tacos de pollo).
const FAMILIA_PROTEINA = {
 "Pechuga de pollo": "pollo", "Pierna de pollo": "pollo", "Muslo de pollo": "pollo",
 "Pescado blanco": "pescado", "Salmón": "pescado",
 "Atún en agua": "atún", "Atún fresco": "atún",
 "Huevo entero": "huevo", "Claras de huevo": "huevo",
 "Camarón cocido": "camarón",
 "Bistec de res": "res",
 "Pechuga de pavo": "pavo", "Jamón de pavo": "pavo",
 "Queso panela": "queso", "Queso cottage": "queso", "Requesón": "queso",
 "Sardina en jitomate": "sardina"
};

// RESPALDO POR (PROTEÍNA + CARBOHIDRATO)
// Regla de oro: la foto del platillo finalizado SIEMPRE debe mostrar el
// carbohidrato que la jugadora eligió. Cuando los ingredientes no forman un
// platillo conocido —o el platillo reconocido muestra otro carbohidrato (o
// ninguno)—, se usa esta tabla: una sola foto por carbohidrato, y si hay una
// foto con la proteína elegida (porProteina), se usa esa. Así casi ningún
// plato cae en las fotos separadas por partes.
// Cada entrada tiene foto, nombre, frase y nota; porProteina es opcional y
// usa las mismas claves de FAMILIA_PROTEINA. Todas las fotos son reales y
// fueron descargadas y revisadas antes de elegirse.
const RESPALDO_CARBO = {
 "Tortilla de maíz": {
  "foto": "https://tastingtable.com/img/gallery/15-types-of-tacos-explained/tacos-de-pollo-1670427057.jpg",
  "nombre": "Tacos de pollo",
  "frase": "¡Tu platillo son tacos de pollo!",
  "nota": "Tortilla de maíz con pollo, cebolla y cilantro.",
  "porProteina": {
   "res": { "foto": "https://live.staticflickr.com/3229/3046924268_a89692b679_b.jpg", "nombre": "Tacos de res", "frase": "¡Tu platillo son tacos de res!", "nota": "Tortilla de maíz con res, cebolla y cilantro." },
   "pescado": { "foto": "https://live.staticflickr.com/6152/6197787036_31795018dc_b.jpg", "nombre": "Tacos de pescado", "frase": "¡Tu platillo son tacos de pescado!", "nota": "Tortilla de maíz con pescado, repollo y pico de gallo." },
   "huevo": { "foto": "https://upload.wikimedia.org/wikipedia/commons/3/32/Ela_huevos_rancheros.jpg", "nombre": "Huevos rancheros", "frase": "¡Tu platillo son huevos rancheros!", "nota": "Huevo con tortilla, salsa, arroz y frijoles." },
   "queso": { "foto": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Quesadilla_de_queso_con_salsa_verde.jpg", "nombre": "Quesadilla de queso", "frase": "¡Tu platillo es una quesadilla de queso!", "nota": "Tortilla de maíz con queso y salsa verde." }
  }
 },
 "Arroz cocido": {
  "foto": "https://quehagodecomer.com/wp-content/uploads/sites/22/2025/11/QueHagoDeComer_Arroz_Pollo_Verduras.jpg",
  "nombre": "Pollo con arroz",
  "frase": "¡Tu platillo es pollo con arroz!",
  "nota": "Pollo, arroz y verduras: un clásico completo.",
  "porProteina": {
   "pescado": { "foto": "https://www.arise-app.com/images/dishes/es/pescado-con-arroz-y-ensalada-oairi8.webp", "nombre": "Pescado con arroz", "frase": "¡Tu platillo es pescado con arroz!", "nota": "Pescado, arroz y ensalada fresca." },
   "res": { "foto": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Peru_Bistec_con_arroz.jpg", "nombre": "Bistec con arroz", "frase": "¡Tu platillo es bistec con arroz!", "nota": "Res con arroz, huevo y plátano: un clásico con todo." },
   "huevo": { "foto": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Arroz_con_huevo.jpg", "nombre": "Arroz con huevo", "frase": "¡Tu platillo es arroz con huevo!", "nota": "Arroz con huevo estrellado, sencillo y completo." },
   "camarón": { "foto": "https://live.staticflickr.com/1287/833253490_27119953c3_b.jpg", "nombre": "Arroz con camarones", "frase": "¡Tu platillo es arroz con camarones!", "nota": "Arroz con camarones, jitomate y queso." },
   "atún": { "foto": "https://live.staticflickr.com/1904/43619902070_35f97310b2_b.jpg", "nombre": "Arroz con atún", "frase": "¡Tu platillo es arroz con atún!", "nota": "Arroz con atún, chícharos y cebollín." }
  }
 },
 "Avena cocida": {
  "foto": "https://www.arise-app.com/images/dishes/es/avena-con-platano-y-fresas-eh2ab.webp",
  "nombre": "Avena con fruta",
  "frase": "¡Tu platillo es avena con fruta!",
  "nota": "Avena con fruta fresca y semillas."
 },
 "Papa cocida": {
  "foto": "https://live.staticflickr.com/65535/54465807056_da5e92a910_b.jpg",
  "nombre": "Pollo asado con papas",
  "frase": "¡Tu platillo es pollo asado con papas!",
  "nota": "Pollo asado con papas y verduras.",
  "porProteina": {
   "pescado": { "foto": "https://live.staticflickr.com/7047/6996457500_287e1f2cc0_b.jpg", "nombre": "Pescado con papas", "frase": "¡Tu platillo es pescado con papas!", "nota": "Pescado con papas y zanahorias." },
   "res": { "foto": "https://live.staticflickr.com/89/227295117_f4317e8ad3_b.jpg", "nombre": "Bistec con papa", "frase": "¡Tu platillo es bistec con papa!", "nota": "Res con papa horneada y elote." }
  }
 },
 "Elote cocido": {
  "foto": "https://live.staticflickr.com/8614/15627628683_541372560b.jpg",
  "nombre": "Elotes asados",
  "frase": "¡Tu platillo son elotes asados!",
  "nota": "Elote asado, directo del comal."
 },
 "Espagueti cocido": {
  "foto": "https://d36fw6y2wq3bat.cloudfront.net/recipes/espaguetis-con-champinones-y-esparragos/900/espaguetis-con-champinones-y-esparragos.jpg",
  "nombre": "Pasta con verduras",
  "frase": "¡Tu platillo es pasta con verduras!",
  "nota": "Espagueti con champiñones y verduras.",
  "porProteina": {
   "pollo": { "foto": "https://live.staticflickr.com/4252/35407435755_74247a3e88_b.jpg", "nombre": "Pasta con pollo", "frase": "¡Tu platillo es pasta con pollo!", "nota": "Pasta con pollo y nueces." }
  }
 },
 "Pan de caja integral": {
  "foto": "https://media.transformbypaula.com/wp-content/uploads/2024/05/pan-integral-con-pechuga-de-pavo-tomate-lechuga-y-aguacate--600x600.jpg",
  "nombre": "Sándwich integral",
  "frase": "¡Tu platillo es un sándwich integral!",
  "nota": "Pan integral, pavo, lechuga, jitomate y aguacate.",
  "porProteina": {
   "pollo": { "foto": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Sandwich_de_pollo_%28Septiembre_14%2C_2022%29.jpg", "nombre": "Sándwich de pollo", "frase": "¡Tu platillo es un sándwich de pollo!", "nota": "Pan con pollo, jamón, lechuga y jitomate." }
  }
 },
 "Quinua cocida": {
  "foto": "https://live.staticflickr.com/7256/7020835611_6c3170c120_b.jpg",
  "nombre": "Ensalada de quinua",
  "frase": "¡Tu platillo es una ensalada de quinua!",
  "nota": "Quinua con germinados, zanahoria y cebolla."
 },
 "Camote cocido": {
  "foto": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Camote_con_miel_de_piloncillo.jpg",
  "nombre": "Camote con miel",
  "frase": "¡Tu platillo es camote con miel!",
  "nota": "Camote cocido con miel de piloncillo."
 },
 "Bolillo": {
  "foto": "https://live.staticflickr.com/6027/5981211272_d59f477408.jpg",
  "nombre": "Torta",
  "frase": "¡Tu platillo es una torta!",
  "nota": "Bolillo con frijoles y queso."
 },
 "Amaranto": {
  "foto": "https://live.staticflickr.com/158/411886627_d10a1693d1_b.jpg",
  "nombre": "Amaranto",
  "frase": "¡Tu platillo es amaranto!",
  "nota": "Amaranto reventado, crujiente y con fibra."
 },
 "Palomitas naturales": {
  "foto": "https://live.staticflickr.com/7233/7103995633_deaae2b7d8.jpg",
  "nombre": "Palomitas naturales",
  "frase": "¡Tu platillo son palomitas naturales!",
  "nota": "Palomitas naturales, sin mantequilla ni sal de más."
 },
 "Tostadas horneadas": {
  "foto": "https://www.arise-app.com/images/dishes/es/tostadas-de-atun-y-guacamol-it3gso.webp",
  "nombre": "Tostadas de atún",
  "frase": "¡Tu platillo son tostadas de atún!",
  "nota": "Tostadas con atún, guacamole, jitomate y cebolla.",
  "porProteina": {
   "pollo": { "foto": "https://live.staticflickr.com/6197/6023267749_a0800d5f82_b.jpg", "nombre": "Tostada de pollo", "frase": "¡Tu platillo es una tostada de pollo!", "nota": "Tostada con pollo pibil, queso y cebolla." }
  }
 },
 "Frijoles": {
  "foto": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Frijoles_de_la_olla_1.jpg",
  "nombre": "Frijoles de la olla",
  "frase": "¡Tu platillo son frijoles de la olla!",
  "nota": "Frijoles con jitomate, cilantro y queso."
 },
 "Lentejas": {
  "foto": "https://recetas.encolombia.com/wp-content/uploads/2026/02/sopa-de-lentejas-casera.jpg",
  "nombre": "Sopa de lentejas",
  "frase": "¡Tu platillo es una sopa de lentejas!",
  "nota": "Lentejas con jitomate, cebolla y verduras."
 },
 "Garbanzos": {
  "foto": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Ensalada_de_garbanzos.jpg",
  "nombre": "Ensalada de garbanzos",
  "frase": "¡Tu platillo es una ensalada de garbanzos!",
  "nota": "Garbanzos con jitomate, pimiento, cebolla y elote."
 },
 "Habas": {
  "foto": "https://live.staticflickr.com/3395/3301085133_4ff289dab7_b.jpg",
  "nombre": "Habas con jamón",
  "frase": "¡Tu platillo son habas con jamón!",
  "nota": "Habas con jamón y huevo, bien sazonadas."
 }
};

