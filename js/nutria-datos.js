// Datos del juego El día de la nutria — 11 momentos + 4 desayunos.
// La nutria es solo el dibujo (SVG, café, panza crema, gorro verde); no hay foto real.
const NUTRIA_MOMENTOS = [
 {
  "t": "Despertar",
  "x": "La nutria se despereza y abre la ventana. Respira hondo, estírate un poco y saluda al día.",
  "a": "Me desperecé"
 },
 {
  "t": "Tomar agua",
  "x": "Un vaso de agua para despertar el cuerpo. Así, sin prisa.",
  "a": "Tomé mi vaso de agua"
 },
 {
  "t": "Desayunar",
  "x": "La nutria desayuna rico. Elige uno de los 4 platos, el que más se te antoje hoy.",
  "a": "Elegir mi plato"
 },
 {
  "t": "Moverse",
  "x": "La nutria se mueve: estiramientos suaves o una vuelta por la casa. Poquito, pero moverse.",
  "a": "Me moví un poco"
 },
 {
  "t": "Media mañana",
  "x": "Una fruta o una colación ligera para seguir con energía hasta la comida.",
  "a": "Comí mi colación"
 },
 {
  "t": "Comer",
  "x": "La hora de comer: un plato con verduras, proteína y carbohidratos. A gusto y sin prisa.",
  "a": "Comí a gusto"
 },
 {
  "t": "Caminar 100 pasos",
  "x": "La nutria camina en la tarde. Cada pasito suma: dale al botón hasta llegar a 100 pasos.",
  "a": "Dar un pasito"
 },
 {
  "t": "Tomar agua",
  "x": "Otro vaso de agua para la tarde. El cuerpo lo agradece.",
  "a": "Tomé agua"
 },
 {
  "t": "Cenar",
  "x": "Una cena ligera y tranquila, para cerrar el día a gusto.",
  "a": "Cené"
 },
 {
  "t": "Ritual nocturno",
  "x": "La nutria prepara su ropa, apaga las pantallas y se relaja un rato.",
  "a": "Hice mi ritual"
 },
 {
  "t": "Dormir",
  "x": "A dormir a buena hora. Descansar también es cuidarse.",
  "a": "Me acosté"
 }
];
const NUTRIA_DESAYUNOS = [
 {
  "n": "Avena con fruta",
  "d": "Avena cocida con fresas y plátano. Dulce, con fibra y sin prisa.",
  "foto": "https://live.staticflickr.com/6020/5998383118_2abb1d5cdd_b.jpg",
  "foto_titulo": "food_breakfast_oatmeal_ingredients_1"
 },
 {
  "n": "Huevito con frijoles",
  "d": "Huevo con frijoles y tortilla. Proteína y fibra para empezar fuerte.",
  "foto": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20120%2090%22%3E%3Crect%20width%3D%22120%22%20height%3D%2290%22%20rx%3D%2214%22%20fill%3D%22%23FFF7EC%22%2F%3E%3Cellipse%20cx%3D%2260%22%20cy%3D%2248%22%20rx%3D%2246%22%20ry%3D%2234%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23E8DCCF%22%20stroke-width%3D%224%22%2F%3E%3Cellipse%20cx%3D%2246%22%20cy%3D%2246%22%20rx%3D%2222%22%20ry%3D%2218%22%20fill%3D%22%23FFFDF6%22%20stroke%3D%22%23F0E4D8%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%2246%22%20cy%3D%2246%22%20r%3D%2210%22%20fill%3D%22%23F6C453%22%2F%3E%3Ccircle%20cx%3D%2242.5%22%20cy%3D%2242.5%22%20r%3D%222.6%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.85%22%2F%3E%3Cellipse%20cx%3D%2278%22%20cy%3D%2252%22%20rx%3D%2211%22%20ry%3D%227%22%20fill%3D%22%236D4C41%22%20transform%3D%22rotate%28-18%2078%2052%29%22%2F%3E%3Cellipse%20cx%3D%2272%22%20cy%3D%2260%22%20rx%3D%2210%22%20ry%3D%226.5%22%20fill%3D%22%235D4037%22%20transform%3D%22rotate%2814%2072%2060%29%22%2F%3E%3Cellipse%20cx%3D%2282%22%20cy%3D%2241%22%20rx%3D%229.5%22%20ry%3D%226%22%20fill%3D%22%237B5E52%22%20transform%3D%22rotate%2820%2082%2041%29%22%2F%3E%3Cellipse%20cx%3D%2268%22%20cy%3D%2245%22%20rx%3D%227%22%20ry%3D%224.5%22%20fill%3D%22%238D6E63%22%20transform%3D%22rotate%28-10%2068%2045%29%22%2F%3E%3C%2Fsvg%3E",
  "foto_titulo": "Scrambled Eggs with Chorizo, Cannelini Beans, Cherry Tomatoes - The Maling Room"
 },
 {
  "n": "Yogur con granola y fruta",
  "d": "Yogur natural con granola y fruta. Fresco y rápido.",
  "foto": "https://live.staticflickr.com/152/345532581_a75a2ecb9f_b.jpg",
  "foto_titulo": "House-made yogurt and house-made granola"
 },
 {
  "n": "Molletes con aguacate",
  "d": "Pan con frijoles y aguacate. Crujiente y con grasa buena.",
  "foto": "https://live.staticflickr.com/7789/29470913426_65a4a75bf4_b.jpg",
  "foto_titulo": "Avocado Toast"
 }
];
