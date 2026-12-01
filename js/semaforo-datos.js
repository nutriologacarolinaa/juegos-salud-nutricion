// Datos del juego El semáforo — clasificación verde/amarillo/rojo.
const SEMAFORO_ALIMENTOS = [
 {
  "n": "Brócoli",
  "color": "verde",
  "nivel": "facil",
  "tramposo": false,
  "tip": "El brócoli es de los de seguido: tiene fibra y vitaminas, y va muy bien al vapor o asado.",
  "dato": "1 equivalente de verdura = 25 kcal.",
  "foto": "https://live.staticflickr.com/5055/5478500913_a364fe642e_b.jpg",
  "foto_titulo": "Broccoli"
 },
 {
  "n": "Manzana",
  "color": "verde",
  "nivel": "facil",
  "tramposo": false,
  "tip": "La manzana entera, con cáscara, es de seguido: fibra y dulzor natural.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8035/8074168006_dd24e474ac_b.jpg",
  "foto_titulo": "Apples"
 },
 {
  "n": "Zanahoria",
  "color": "verde",
  "nivel": "facil",
  "tramposo": false,
  "tip": "La zanahoria cruda o cocida es de seguido: cruje rico y tiene vitamina A.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3034/2336528175_4087c9a948.jpg",
  "foto_titulo": "carrots"
 },
 {
  "n": "Agua natural",
  "color": "verde",
  "nivel": "facil",
  "tramposo": false,
  "tip": "El agua es la mejor compañera: de seguido, sin azúcar y sin calorías.",
  "dato": "",
  "foto": "https://live.staticflickr.com/1355/4733920397_23ae87f1f3_b.jpg",
  "foto_titulo": "10 Glasses of Water a Day"
 },
 {
  "n": "Arroz blanco",
  "color": "amarillo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "El arroz es de a veces: da energía, y en porción de ¼ de taza es 1 equivalente.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4009/4506137935_7220186cb4_b.jpg",
  "foto_titulo": "Sauteed Broccoli Rabe, Steamed White Rice, and Oven Fried Catfish"
 },
 {
  "n": "Pan de caja",
  "color": "amarillo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "El pan de caja es de a veces: una rebanada es 1 equivalente; si es integral, mejor por su fibra.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4147/4970309647_1a1252b37d_b.jpg",
  "foto_titulo": "Bread Slices"
 },
 {
  "n": "Tortilla de maíz",
  "color": "amarillo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "La tortilla de maíz es de a veces: una pieza es 1 equivalente y es la base de muchos platillos.",
  "dato": "",
  "foto": "https://live.staticflickr.com/6239/6306095903_78a665890e_b.jpg",
  "foto_titulo": "Mmm... Tacos - chorizo, queso fresco, onions, tomatoes, jalapenos, sour cream, corn tortillas"
 },
 {
  "n": "Queso panela",
  "color": "amarillo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "El queso panela es de a veces: 3 cubos son 1 equivalente de proteína.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/WikiCheese_-_Queso_Panela_01.jpg/1280px-WikiCheese_-_Queso_Panela_01.jpg",
  "foto_titulo": "WikiCheese - Queso Panela 01.jpg"
 },
 {
  "n": "Refresco",
  "color": "rojo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "El refresco es de vez en cuando: una lata tiene como 4 equivalentes de azúcar y no nutre.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Coca-cola_50cl_can_-_Italia.jpg/1280px-Coca-cola_50cl_can_-_Italia.jpg",
  "foto_titulo": "Coca-cola 50cl can - Italia.jpg"
 },
 {
  "n": "Papas fritas",
  "color": "rojo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "Las papitas de bolsa son de vez en cuando: mucha sal y grasa, y se acaban sin sentir.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3041/4569119702_ea5af61ccd_b.jpg",
  "foto_titulo": "Lay's potato chips bag"
 },
 {
  "n": "Dulces",
  "color": "rojo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "Los dulces son de vez en cuando: azúcar concentrada; mejor un poquito y a disfrutarlo.",
  "dato": "",
  "foto": "https://live.staticflickr.com/46/189701592_dbe097f10c.jpg",
  "foto_titulo": "Candy"
 },
 {
  "n": "Helado",
  "color": "rojo",
  "nivel": "facil",
  "tramposo": false,
  "tip": "El helado es de vez en cuando: ½ taza es 1 equivalente de leche con azúcar; se disfruta, no se prohíbe.",
  "dato": "",
  "foto": "https://live.staticflickr.com/7219/7359961804_a7ae244934_b.jpg",
  "foto_titulo": "Sweet Sunday, Ice Cream Edition [162/366]"
 },
 {
  "n": "Espinaca",
  "color": "verde",
  "nivel": "medio",
  "tramposo": false,
  "tip": "La espinaca es de seguido: ½ taza cocida es 1 equivalente y tiene hierro y fibra.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8374/8582554463_163b4120de.jpg",
  "foto_titulo": "#kvpinmybelly Palak Paneer. A spicy kick to fresh spinach leaves with cheese. YUM! #foodspotting"
 },
 {
  "n": "Fresas",
  "color": "verde",
  "nivel": "medio",
  "tramposo": false,
  "tip": "Las fresas son de seguido: 1 taza es 1 equivalente, dulces y con vitamina C.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3603/3453868071_4b82dc96db_b.jpg",
  "foto_titulo": "Strawberries"
 },
 {
  "n": "Naranja",
  "color": "verde",
  "nivel": "medio",
  "tramposo": false,
  "tip": "La naranja entera es de seguido: 1 pieza es 1 equivalente; la fibra está en la fruta, no en el jugo.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8813/16477263453_64c7056c32_b.jpg",
  "foto_titulo": "Orange fruit"
 },
 {
  "n": "Lentejas",
  "color": "verde",
  "nivel": "medio",
  "tramposo": false,
  "tip": "Las lentejas son de seguido: ½ taza es 1 equivalente, con proteína y fibra que llenan.",
  "dato": "",
  "foto": "https://live.staticflickr.com/7198/6858972746_5bb3a58cb1_b.jpg",
  "foto_titulo": "14. cooked lentils"
 },
 {
  "n": "Pechuga de pollo",
  "color": "verde",
  "nivel": "medio",
  "tramposo": false,
  "tip": "La pechuga de pollo sin piel es de seguido: proteína magra, 30 g son 1 equivalente.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Grilled_Chicken_Breasts_%2828905381261%29.jpg",
  "foto_titulo": "Grilled Chicken Breasts (28905381261).jpg"
 },
 {
  "n": "Yogur natural sin azúcar",
  "color": "verde",
  "nivel": "medio",
  "tramposo": false,
  "tip": "El yogur natural sin azúcar es de seguido: ¾ de taza es 1 equivalente y tiene proteína y calcio.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Plain_Yogurt.jpg/1280px-Plain_Yogurt.jpg",
  "foto_titulo": "Plain Yogurt.jpg"
 },
 {
  "n": "Avena natural",
  "color": "verde",
  "nivel": "medio",
  "tramposo": false,
  "tip": "La avena natural es de seguido: ¼ de taza en hojuelas es 1 equivalente, con fibra que ayuda a la glucosa.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3198/2732313297_4ea744bee1_b.jpg",
  "foto_titulo": "Breakfast porridge"
 },
 {
  "n": "Pasta",
  "color": "amarillo",
  "nivel": "medio",
  "tramposo": false,
  "tip": "La pasta es de a veces: ⅓ de taza cocida es 1 equivalente.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Cooked_spaghetti.jpg",
  "foto_titulo": "Cooked spaghetti"
 },
 {
  "n": "Papa",
  "color": "amarillo",
  "nivel": "medio",
  "tramposo": false,
  "tip": "La papa cocida es de a veces: ½ pieza es 1 equivalente.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Boiled_potatoes_with_salt_-_Massachusetts.jpg/1280px-Boiled_potatoes_with_salt_-_Massachusetts.jpg",
  "foto_titulo": "Boiled potatoes with salt - Massachusetts.jpg"
 },
 {
  "n": "Huevo",
  "color": "amarillo",
  "nivel": "medio",
  "tramposo": false,
  "tip": "El huevo es de a veces: 1 pieza es 1 equivalente; tiene proteína y es muy versátil.",
  "dato": "",
  "foto": "https://live.staticflickr.com/8253/8749857318_533678fc8b_b.jpg",
  "foto_titulo": "Cooling oven prepared 'boiled' eggs"
 },
 {
  "n": "Leche",
  "color": "amarillo",
  "nivel": "medio",
  "tramposo": false,
  "tip": "La leche es de a veces: 1 taza es 1 equivalente.",
  "dato": "1 vaso de leche = 12 g de carbohidratos.",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Glass_of_milk_on_tablecloth.jpg",
  "foto_titulo": "Glass of milk on tablecloth"
 },
 {
  "n": "Aguacate",
  "color": "amarillo",
  "nivel": "medio",
  "tramposo": false,
  "tip": "El aguacate es de a veces: ¼ de pieza es 1 equivalente; es grasa buena, pero en porción.",
  "dato": "",
  "foto": "https://live.staticflickr.com/65535/49266149958_fc3ef0102d_b.jpg",
  "foto_titulo": "Hass avocado halves"
 },
 {
  "n": "Pan dulce",
  "color": "rojo",
  "nivel": "medio",
  "tramposo": false,
  "tip": "El pan dulce es de vez en cuando: ⅓ de pieza es 1 equivalente; se disfruta con café, sin culpa.",
  "dato": "",
  "foto": "https://live.staticflickr.com/2020/2219625291_99de8bea5e_b.jpg",
  "foto_titulo": "Sweet bread"
 },
 {
  "n": "Donas",
  "color": "rojo",
  "nivel": "medio",
  "tramposo": false,
  "tip": "Las donas son de vez en cuando: harina refinada, azúcar y grasa frita.",
  "dato": "",
  "foto": "https://live.staticflickr.com/6132/5917694470_a3f52ea57c_b.jpg",
  "foto_titulo": "Donuts"
 },
 {
  "n": "Jugo de naranja",
  "color": "rojo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposo! El jugo de naranja parece sano, pero es de vez en cuando: al exprimirlo se pierde la fibra y queda el azúcar concentrada. Mejor la naranja entera.",
  "dato": "½ taza de jugo = 1 equivalente de fruta, pero sin la fibra.",
  "foto": "https://live.staticflickr.com/5175/5453632542_aba35ca1b9_b.jpg",
  "foto_titulo": "Orange juice glass in HDR fx"
 },
 {
  "n": "Barrita de granola",
  "color": "amarillo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposa! La barrita de granola parece saludable, pero muchas traen tanta azúcar como un dulce. Es de a veces: revisa la etiqueta.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4046/4499882995_dbfd0e902d_b.jpg",
  "foto_titulo": "Chewy Granola Bars"
 },
 {
  "n": "Yogur con fruta",
  "color": "amarillo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposo! El yogur con fruta suena sano, pero el azúcar añadida lo mueve a a veces. El natural sin azúcar es el de seguido.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3458/3399409281_6c000775b4_b.jpg",
  "foto_titulo": "Food project 40 - Granola fruit yogurt breakfast"
 },
 {
  "n": "Palomitas de cine",
  "color": "rojo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposas! Las palomitas naturales son de a veces, pero las de cine con mantequilla y sal son de vez en cuando.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3917/14369594251_e1e0f9fdbe_b.jpg",
  "foto_titulo": "Popcorn bowl"
 },
 {
  "n": "Jugo de caja",
  "color": "rojo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposo! El jugo de caja dice 'néctar' pero casi siempre es agua con azúcar. Es de vez en cuando.",
  "dato": "",
  "foto": "https://live.staticflickr.com/54/149051867_9ac0163171_b.jpg",
  "foto_titulo": "everett drinking trader joe's juice box"
 },
 {
  "n": "Cereal azucarado",
  "color": "rojo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposo! El cereal azucarado de caja parece desayuno, pero es de vez en cuando: mucha azúcar y poca fibra. La avena natural es la de seguido.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4636/39085235952_502fa7a06d_b.jpg",
  "foto_titulo": "Boo Berry cereal. I forgot how sugary it can get. I had Corn Flakes before and after this bowl, so I'm good.👻 #booBerry #cereal #sugar #childhood #memories #ghost #cornFlakes #morning #breakfast #markham #yum"
 },
 {
  "n": "Galletas maría",
  "color": "amarillo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposas! Las galletas maría se sienten ligeras, pero son harina refinada con azúcar: de a veces, 5 piezas son 1 equivalente.",
  "dato": "",
  "foto": "https://live.staticflickr.com/4130/4956021509_c4ca4a02c8_b.jpg",
  "foto_titulo": "Maria biscuits: nice cookies Sent from my BlackBerry wireless device"
 },
 {
  "n": "Refresco light",
  "color": "amarillo",
  "nivel": "dificil",
  "tramposo": true,
  "tip": "¡Tramposo! El refresco light no tiene azúcar, pero tampoco nutre: es de a veces y el agua sigue siendo mejor.",
  "dato": "",
  "foto": "https://live.staticflickr.com/3884/14909749438_398bf7a232.jpg",
  "foto_titulo": "With love #love #coke #dietcoke #diet #soda #can #brunch #amour #hipstamatic"
 },
 {
  "n": "Salmón",
  "color": "verde",
  "nivel": "dificil",
  "tramposo": false,
  "tip": "El salmón es de seguido: 30 g son 1 equivalente, con grasas buenas para el corazón.",
  "dato": "",
  "foto": "https://live.staticflickr.com/82/236209626_60c3d94d2c_b.jpg",
  "foto_titulo": "Grilled salmon fillets"
 },
 {
  "n": "Nueces",
  "color": "verde",
  "nivel": "dificil",
  "tramposo": false,
  "tip": "Las nueces son de seguido: 5 mitades son 1 equivalente; grasa buena, en porción.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1280px-Walnuts_-_whole_and_open_with_halved_kernel.jpg",
  "foto_titulo": "Walnuts - whole and open with halved kernel.jpg"
 },
 {
  "n": "Garbanzos",
  "color": "verde",
  "nivel": "dificil",
  "tramposo": false,
  "tip": "Los garbanzos son de seguido: ½ taza es 1 equivalente, con proteína y fibra.",
  "dato": "",
  "foto": "https://live.staticflickr.com/5055/5472936303_6c855d7a6d_b.jpg",
  "foto_titulo": "Slow Cooked Chickpeas"
 },
 {
  "n": "Crema de cacahuate",
  "color": "amarillo",
  "nivel": "dificil",
  "tramposo": false,
  "tip": "La crema de cacahuate es de a veces: 2 cucharaditas son 1 equivalente.",
  "dato": "",
  "foto": "https://live.staticflickr.com/2040/1938674453_1f06fa4a5c_b.jpg",
  "foto_titulo": "Peanut Butter"
 },
 {
  "n": "Queso crema",
  "color": "amarillo",
  "nivel": "dificil",
  "tramposo": false,
  "tip": "El queso crema es de a veces: 1 cucharada es 1 equivalente.",
  "dato": "",
  "foto": "https://upload.wikimedia.org/wikipedia/commons/7/76/2019-10-12_15_31_00_A_open_carton_of_Harris_Teeter_Plain_Cream_Cheese_Spread_in_the_Dulles_section_of_Sterling%2C_Loudoun_County%2C_Virginia.jpg",
  "foto_titulo": "2019-10-12 15 31 00 A open carton of Harris Teeter Plain Cream Cheese Spread in the Dulles section of Sterling, Loudoun County, Virginia"
 },
 {
  "n": "Mayonesa",
  "color": "amarillo",
  "nivel": "dificil",
  "tramposo": false,
  "tip": "La mayonesa es de a veces: 1 cucharadita es 1 equivalente.",
  "dato": "",
  "foto": "https://live.staticflickr.com/1206/1295282502_9715f8ffe4.jpg",
  "foto_titulo": "Mayonnaise"
 },
 {
  "n": "Salchicha",
  "color": "rojo",
  "nivel": "dificil",
  "tramposo": false,
  "tip": "La salchicha es de vez en cuando: es carne procesada con mucha sal y grasa.",
  "dato": "",
  "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Sausages_on_a_Grill.jpg/1280px-Sausages_on_a_Grill.jpg",
  "foto_titulo": "Sausages on a Grill.jpg"
 }
];
