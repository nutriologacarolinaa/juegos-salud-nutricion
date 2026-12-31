// Datos del juego El semáforo — clasificación verde/amarillo/rojo.
// 55 alimentos con foto real (14 nuevos en la revisión 2026-12-03).
// Sin niveles: el reto es la rapidez — mientras más rápido aciertes, más puntos.
const SEMAFORO_ALIMENTOS = [
 {
  "n": "Brócoli",
  "color": "verde",
  "tramposo": false,
  "tip": "El brócoli es de los de seguido: tiene fibra y vitaminas, y va muy bien al vapor o asado.",
  "dato": "1 equivalente de verdura = 25 kcal.",
  "foto": "https://live.staticflickr.com/5055/5478500913_a364fe642e_b.jpg",
  "foto_titulo": "Broccoli"
 },
 {
  "n": "Manzana",
  "color": "verde",
  "tramposo": false,
  "tip": "La manzana entera, con cáscara, es de seguido: fibra y dulzor natural.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8035/8074168006_dd24e474ac_b.jpg",
  "foto_titulo": "Apples"
 },
 {
  "n": "Zanahoria",
  "color": "verde",
  "tramposo": false,
  "tip": "La zanahoria cruda o cocida es de seguido: cruje rico y tiene vitamina A.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4083/5165403759_57de3c1450_b.jpg",
  "foto_titulo": "Carrots, Carrots and Carrots"
 },
 {
  "n": "Agua natural",
  "color": "verde",
  "tramposo": false,
  "tip": "El agua es la mejor compañera: de seguido, sin azúcar y sin calorías.",
  "dato": "",
  "foto": "https://live.staticflickr.com/1355/4733920397_23ae87f1f3_b.jpg",
  "foto_titulo": "10 Glasses of Water a Day"
 },
 {
  "n": "Arroz blanco",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El arroz es de a veces: da energía, y en porción de ¼ de taza es 1 equivalente.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/7/77/Steamed_rice_in_bowl_01.jpg",
  "foto_titulo": "Steamed rice in bowl 01"
 },
 {
  "n": "Pan de caja",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El pan de caja es de a veces: una rebanada es 1 equivalente; si es integral, mejor por su fibra.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4147/4970309647_1a1252b37d_b.jpg",
  "foto_titulo": "Bread Slices"
 },
 {
  "n": "Tortilla de maíz",
  "color": "amarillo",
  "tramposo": false,
  "tip": "La tortilla de maíz es de a veces: una pieza es 1 equivalente y es la base de muchos platillos.",
  "dato": "",
  "foto": "https://live.staticflickr.com/51/151010202_ea90f701b5_b.jpg",
  "foto_titulo": "corn tortillas"
 },
 {
  "n": "Queso panela",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El queso panela es de a veces: 3 cubos son 1 equivalente de proteína.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/WikiCheese_-_Queso_Panela_01.jpg/1280px-WikiCheese_-_Queso_Panela_01.jpg",
  "foto_titulo": "WikiCheese - Queso Panela 01.jpg"
 },
 {
  "n": "Refresco",
  "color": "rojo",
  "tramposo": false,
  "tip": "El refresco es de vez en cuando: una lata tiene como 4 equivalentes de azúcar y no nutre.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Coca-cola_50cl_can_-_Italia.jpg/1280px-Coca-cola_50cl_can_-_Italia.jpg",
  "foto_titulo": "Coca-cola 50cl can - Italia.jpg"
 },
 {
  "n": "Papas fritas",
  "color": "rojo",
  "tramposo": false,
  "tip": "Las papas fritas servidas son de vez en cuando: mucha sal y grasa, y se acaban sin sentir.",
  "dato": "",
  "foto": "https://live.staticflickr.com/22/42711932_63275a104a_b.jpg",
  "foto_titulo": "fast food is the best!"
 },
 {
  "n": "Dulces",
  "color": "rojo",
  "tramposo": false,
  "tip": "Los dulces son de vez en cuando: azúcar concentrada; mejor un poquito y a disfrutarlo.",
  "dato": "",
  "foto": "https://live.staticflickr.com/46/189701592_dbe097f10c.jpg",
  "foto_titulo": "Candy"
 },
 {
  "n": "Helado",
  "color": "rojo",
  "tramposo": false,
  "tip": "El helado es de vez en cuando: ½ taza es 1 equivalente; se disfruta, no se prohíbe.",
  "dato": "",
  "foto": "https://live.staticflickr.com/7219/7359961804_a7ae244934_b.jpg",
  "foto_titulo": "Sweet Sunday, Ice Cream Edition [162/366]"
 },
 {
  "n": "Espinaca",
  "color": "verde",
  "tramposo": false,
  "tip": "La espinaca es de seguido: ½ taza cocida es 1 equivalente y tiene hierro y fibra.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8374/8582554463_163b4120de.jpg",
  "foto_titulo": "#kvpinmybelly Palak Paneer. A spicy kick to fresh spinach leaves with cheese. YUM! #foodspotting"
 },
 {
  "n": "Fresas",
  "color": "verde",
  "tramposo": false,
  "tip": "Las fresas son de seguido: 1 taza es 1 equivalente, dulces y con vitamina C.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3603/3453868071_4b82dc96db_b.jpg",
  "foto_titulo": "Strawberries"
 },
 {
  "n": "Naranja",
  "color": "verde",
  "tramposo": false,
  "tip": "La naranja entera es de seguido: 1 pieza es 1 equivalente; la fibra está en la fruta, no en el jugo.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8813/16477263453_64c7056c32_b.jpg",
  "foto_titulo": "Orange fruit"
 },
 {
  "n": "Lentejas",
  "color": "verde",
  "tramposo": false,
  "tip": "Las lentejas son de seguido: ½ taza es 1 equivalente, con proteína y fibra que llenan.",
  "dato": "",
  "foto": "https://live.staticflickr.com/7198/6858972746_5bb3a58cb1_b.jpg",
  "foto_titulo": "14. cooked lentils"
 },
 {
  "n": "Pechuga de pollo",
  "color": "verde",
  "tramposo": false,
  "tip": "La pechuga de pollo sin piel es de seguido: proteína magra, 30 g son 1 equivalente.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Grilled_Chicken_Breasts_%2828905381261%29.jpg",
  "foto_titulo": "Grilled Chicken Breasts (28905381261).jpg"
 },
 {
  "n": "Yogur natural sin azúcar",
  "color": "verde",
  "tramposo": false,
  "tip": "El yogur natural sin azúcar es de seguido: ¾ de taza es 1 equivalente y tiene proteína y calcio.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Plain_Yogurt.jpg/1280px-Plain_Yogurt.jpg",
  "foto_titulo": "Plain Yogurt.jpg"
 },
 {
  "n": "Avena natural",
  "color": "verde",
  "tramposo": false,
  "tip": "La avena natural es de seguido: ¼ de taza en hojuelas es 1 equivalente, con fibra que ayuda a la glucosa.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3198/2732313297_4ea744bee1_b.jpg",
  "foto_titulo": "Breakfast porridge"
 },
 {
  "n": "Pasta",
  "color": "amarillo",
  "tramposo": false,
  "tip": "La pasta es de a veces: ⅓ de taza cocida es 1 equivalente.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Cooked_spaghetti.jpg",
  "foto_titulo": "Cooked spaghetti"
 },
 {
  "n": "Papa",
  "color": "amarillo",
  "tramposo": false,
  "tip": "La papa cocida es de a veces: ½ pieza es 1 equivalente.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Boiled_potatoes_with_salt_-_Massachusetts.jpg/1280px-Boiled_potatoes_with_salt_-_Massachusetts.jpg",
  "foto_titulo": "Boiled potatoes with salt - Massachusetts.jpg"
 },
 {
  "n": "Huevo",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El huevo es de a veces: 1 pieza es 1 equivalente; tiene proteína y es muy versátil.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8253/8749857318_533678fc8b_b.jpg",
  "foto_titulo": "Cooling oven prepared 'boiled' eggs"
 },
 {
  "n": "Agua de jamaica con azúcar",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El agua de jamaica con azúcar es de a veces: el azúcar es lo que la pone en amarillo; sin azúcar, sería verde.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Agua_de_jamaica.jpg",
  "foto_titulo": "Agua de jamaica"
 },
 {
  "n": "Aguacate",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El aguacate es de a veces: ¼ de pieza es 1 equivalente; es grasa buena, pero en porción.",
  "dato": "",
  "foto": "https://live.staticflickr.com/65535/49266149958_fc3ef0102d_b.jpg",
  "foto_titulo": "Hass avocado halves"
 },
 {
  "n": "Pan dulce",
  "color": "rojo",
  "tramposo": false,
  "tip": "El pan dulce es de vez en cuando: ⅓ de pieza es 1 equivalente; se disfruta con café, sin culpa.",
  "dato": "",
  "foto": "https://live.staticflickr.com/2020/2219625291_99de8bea5e_b.jpg",
  "foto_titulo": "Sweet bread"
 },
 {
  "n": "Donas",
  "color": "rojo",
  "tramposo": false,
  "tip": "Las donas son de vez en cuando: harina refinada, azúcar y grasa frita.",
  "dato": "",
  "foto": "https://live.staticflickr.com/6132/5917694470_a3f52ea57c_b.jpg",
  "foto_titulo": "Donuts"
 },
 {
  "n": "Jugo de naranja",
  "color": "rojo",
  "tramposo": true,
  "tip": "¡Tramposo! El jugo de naranja parece sano, pero es de vez en cuando: al exprimirlo se pierde la fibra y queda el azúcar concentrada. Mejor la naranja entera.",
  "dato": "½ taza de jugo = 1 equivalente de fruta, pero sin la fibra.",
  "foto": "https://live.staticflickr.com/5816/22927732374_06442014fd_b.jpg",
  "foto_titulo": "Fresh glass of orange juice"
 },
 {
  "n": "Barrita de granola",
  "color": "amarillo",
  "tramposo": true,
  "tip": "¡Tramposa! La barrita de granola parece saludable, pero muchas traen tanta azúcar como un dulce. Es de a veces: revisa la etiqueta.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4046/4499882995_dbfd0e902d_b.jpg",
  "foto_titulo": "Chewy Granola Bars"
 },
 {
  "n": "Yogur con fruta",
  "color": "amarillo",
  "tramposo": true,
  "tip": "¡Tramposo! El yogur con fruta suena sano, pero el azúcar añadida lo mueve a a veces. El natural sin azúcar es el de seguido.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3458/3399409281_6c000775b4_b.jpg",
  "foto_titulo": "Food project 40 - Granola fruit yogurt breakfast"
 },
 {
  "n": "Palomitas de cine",
  "color": "rojo",
  "tramposo": true,
  "tip": "¡Tramposas! Las palomitas naturales son de a veces, pero las de cine con mantequilla y sal son de vez en cuando.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3917/14369594251_e1e0f9fdbe_b.jpg",
  "foto_titulo": "Popcorn bowl"
 },
 {
  "n": "Jugo de caja",
  "color": "rojo",
  "tramposo": true,
  "tip": "¡Tramposo! El jugo de caja dice 'néctar' pero casi siempre es agua con azúcar. Es de vez en cuando.",
  "dato": "",
  "foto": "https://live.staticflickr.com/1237/867124917_2867869209_b.jpg",
  "foto_titulo": "Cartón de jugo de guayaba"
 },
 {
  "n": "Cereal azucarado",
  "color": "rojo",
  "tramposo": true,
  "tip": "¡Tramposo! El cereal azucarado de caja parece desayuno, pero es de vez en cuando: mucha azúcar y poca fibra. La avena natural es la de seguido.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4636/39085235952_502fa7a06d_b.jpg",
  "foto_titulo": "Boo Berry cereal. I forgot how sugary it can get. I had Corn Flakes before and after this bowl, so I'm good.👻 #booBerry #cereal #sugar #childhood #memories #ghost #cornFlakes #morning #breakfast #markham #yum"
 },
 {
  "n": "Galletas maría",
  "color": "amarillo",
  "tramposo": true,
  "tip": "¡Tramposas! Las galletas maría se sienten ligeras, pero son harina refinada con azúcar: de a veces, 5 piezas son 1 equivalente.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Biskuit_Marie_Regal.jpg/1280px-Biskuit_Marie_Regal.jpg",
  "foto_titulo": "Biskuit Marie Regal"
 },
 {
  "n": "Refresco light",
  "color": "amarillo",
  "tramposo": true,
  "tip": "¡Tramposo! El refresco light no tiene azúcar, pero tampoco nutre: es de a veces y el agua sigue siendo mejor.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3884/14909749438_398bf7a232.jpg",
  "foto_titulo": "With love #love #coke #dietcoke #diet #soda #can #brunch #amour #hipstamatic"
 },
 {
  "n": "Salmón",
  "color": "verde",
  "tramposo": false,
  "tip": "El salmón es de seguido: 30 g son 1 equivalente, con grasas buenas para el corazón.",
  "dato": "",
  "foto": "https://live.staticflickr.com/82/236209626_60c3d94d2c_b.jpg",
  "foto_titulo": "Grilled salmon fillets"
 },
 {
  "n": "Nueces",
  "color": "verde",
  "tramposo": false,
  "tip": "Las nueces son de seguido: 5 mitades son 1 equivalente; grasa buena, en porción.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1280px-Walnuts_-_whole_and_open_with_halved_kernel.jpg",
  "foto_titulo": "Walnuts - whole and open with halved kernel.jpg"
 },
 {
  "n": "Garbanzos",
  "color": "verde",
  "tramposo": false,
  "tip": "Los garbanzos son de seguido: ½ taza es 1 equivalente, con proteína y fibra.",
  "dato": "",
  "foto": "https://live.staticflickr.com/5055/5472936303_6c855d7a6d_b.jpg",
  "foto_titulo": "Slow Cooked Chickpeas"
 },
 {
  "n": "Crema de cacahuate",
  "color": "amarillo",
  "tramposo": false,
  "tip": "La crema de cacahuate es de a veces: 2 cucharaditas son 1 equivalente.",
  "dato": "",
  "foto": "https://live.staticflickr.com/2040/1938674453_1f06fa4a5c_b.jpg",
  "foto_titulo": "Peanut Butter"
 },
 {
  "n": "Queso crema",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El queso crema es de a veces: 1 cucharada es 1 equivalente.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/7/76/2019-10-12_15_31_00_A_open_carton_of_Harris_Teeter_Plain_Cream_Cheese_Spread_in_the_Dulles_section_of_Sterling%2C_Loudoun_County%2C_Virginia.jpg",
  "foto_titulo": "2019-10-12 15 31 00 A open carton of Harris Teeter Plain Cream Cheese Spread in the Dulles section of Sterling, Loudoun County, Virginia"
 },
 {
  "n": "Mayonesa",
  "color": "amarillo",
  "tramposo": false,
  "tip": "La mayonesa es de a veces: 1 cucharadita es 1 equivalente.",
  "dato": "",
  "foto": "https://live.staticflickr.com/1206/1295282502_9715f8ffe4.jpg",
  "foto_titulo": "Mayonnaise"
 },
 {
  "n": "Salchicha",
  "color": "rojo",
  "tramposo": false,
  "tip": "La salchicha es de vez en cuando: es carne procesada con mucha sal y grasa.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Sausages_on_a_Grill.jpg/1280px-Sausages_on_a_Grill.jpg",
  "foto_titulo": "Sausages on a Grill.jpg"
 },
 {
  "n": "Frijoles de la olla",
  "color": "verde",
  "tramposo": false,
  "tip": "Los frijoles de la olla son de seguido: ½ taza es 1 equivalente, con proteína y fibra que llenan.",
  "dato": "Con arroz y tortilla, forman proteína completa.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Frijoles_de_la_olla.jpg/960px-Frijoles_de_la_olla.jpg",
  "foto_titulo": "Frijoles de la olla"
 },
 {
  "n": "Nopales",
  "color": "verde",
  "tramposo": false,
  "tip": "Los nopales son de seguido: 1 taza es 1 equivalente, con fibra y casi sin calorías.",
  "dato": "Asados o en ensalada, van con casi todo.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Nopales_%285200439693%29.jpg/960px-Nopales_%285200439693%29.jpg",
  "foto_titulo": "Nopales"
 },
 {
  "n": "Pepino",
  "color": "verde",
  "tramposo": false,
  "tip": "El pepino es de seguido: 1 taza es 1 equivalente; fresco, crujiente y casi todo agua.",
  "dato": "Hidrata y refresca entre comidas.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Cucumber_Slices.JPG/960px-Cucumber_Slices.JPG",
  "foto_titulo": "Cucumber Slices"
 },
 {
  "n": "Lechuga",
  "color": "verde",
  "tramposo": false,
  "tip": "La lechuga es de seguido: 2 tazas son 1 equivalente; suma volumen y casi no pesa.",
  "dato": "Es la base de cualquier ensalada.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Fresh_Green_Lettuce_Leaves_on_a_Plate.jpg/960px-Fresh_Green_Lettuce_Leaves_on_a_Plate.jpg",
  "foto_titulo": "Fresh Green Lettuce Leaves on a Plate"
 },
 {
  "n": "Sandía",
  "color": "verde",
  "tramposo": false,
  "tip": "La sandía es de seguido: 1 taza es 1 equivalente; dulce, fresca y con mucha agua.",
  "dato": "Tiene vitamina C y ayuda a hidratarte.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Slice_of_Watermelon_from_Wilson_Farm%2C_Lexington_MA.jpg/960px-Slice_of_Watermelon_from_Wilson_Farm%2C_Lexington_MA.jpg",
  "foto_titulo": "Slice of Watermelon from Wilson Farm, Lexington MA"
 },
 {
  "n": "Elote cocido",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El elote cocido es de a veces: ½ pieza es 1 equivalente; con limón y sal, sin tanta mayonesa.",
  "dato": "Da energía y fibra.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Corn_on_the_cob_%285178296206%29.jpg/960px-Corn_on_the_cob_%285178296206%29.jpg",
  "foto_titulo": "Corn on the cob"
 },
 {
  "n": "Plátano",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El plátano es de a veces: ½ pieza es 1 equivalente; energía rápida y potasio.",
  "dato": "Práctico para llevar y comer entre comidas.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Cavendish_banana_from_Maracaibo.jpg/960px-Cavendish_banana_from_Maracaibo.jpg",
  "foto_titulo": "Cavendish banana from Maracaibo"
 },
 {
  "n": "Camote",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El camote es de a veces: ¼ de pieza es 1 equivalente; dulce natural con vitamina A.",
  "dato": "Horneado con canela queda dulce sin azúcar añadida.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Cooked_sweet_potatoes.jpg/960px-Cooked_sweet_potatoes.jpg",
  "foto_titulo": "Cooked sweet potatoes"
 },
 {
  "n": "Palomitas naturales",
  "color": "amarillo",
  "tramposo": false,
  "tip": "Las palomitas naturales son de a veces: 3 tazas son 1 equivalente; sin mantequilla ni exceso de sal.",
  "dato": "Son grano entero: las de cine con mantequilla son otra historia.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Popcorn_in_a_bowl.jpg/960px-Popcorn_in_a_bowl.jpg",
  "foto_titulo": "Popcorn in a bowl"
 },
 {
  "n": "Chocolate oscuro",
  "color": "amarillo",
  "tramposo": false,
  "tip": "El chocolate oscuro es de a veces: un cuadrito, despacio; mientras más cacao, mejor.",
  "dato": "Busca 70% de cacao o más.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/2020-02-23_02_24_15_A_Ghirardelli_Dark_Chocolate_Mint_Square_broken_into_two_pieces_in_the_Parkway_Village_section_of_Ewing_Township%2C_Mercer_County%2C_New_Jersey.jpg/960px-thumbnail.jpg",
  "foto_titulo": "Ghirardelli Dark Chocolate Mint Square"
 },
 {
  "n": "Pizza",
  "color": "rojo",
  "tramposo": false,
  "tip": "La pizza es de vez en cuando: 1 rebanada es 1 equivalente; se disfruta, de preferencia con ensalada.",
  "dato": "Queso, masa y grasa en cada rebanada.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Nice_pepperoni_pizza.jpg/960px-Nice_pepperoni_pizza.jpg",
  "foto_titulo": "Nice pepperoni pizza"
 },
 {
  "n": "Hamburguesa",
  "color": "rojo",
  "tramposo": false,
  "tip": "La hamburguesa es de vez en cuando: pan, carne y queso suman rápido; mejor sencilla y con agua.",
  "dato": "Para un antojo, una basta.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Cheeseburger.jpg/960px-Cheeseburger.jpg",
  "foto_titulo": "Cheeseburger"
 },
 {
  "n": "Pastel de chocolate",
  "color": "rojo",
  "tramposo": false,
  "tip": "El pastel de chocolate es de vez en cuando: 1 rebanada es 1 equivalente; para celebrar, despacio.",
  "dato": "Dulce y grasa juntos: por eso llena y pesa.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Piece_of_chocolate_cake_on_a_white_plate_decorated_with_chocolate_sauce.jpg/960px-Piece_of_chocolate_cake_on_a_white_plate_decorated_with_chocolate_sauce.jpg",
  "foto_titulo": "Piece of chocolate cake on a white plate decorated with chocolate sauce"
 },
 {
  "n": "Sopa instantánea",
  "color": "rojo",
  "tramposo": false,
  "tip": "La sopa instantánea es de vez en cuando: mucha sal y poca fibra; si la preparas, agrégale huevo y verduras.",
  "dato": "Un sobre trae casi toda la sal del día.",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Top_Ramen_chicken_flavor.JPG/960px-Top_Ramen_chicken_flavor.JPG",
  "foto_titulo": "Top Ramen chicken flavor"
 }
];
