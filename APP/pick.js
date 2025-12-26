// Pick TypeScript’dagi utility type bo‘lib, u berilgan type ichidan faqat kerakli maydonlarni tanlab oladi.

// =============================================
// ================ Pick =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol o'zining sevimli taomlar ro'yxatidan faqat plov va shashlikni tanlamoqchi.
// FoodMenu type'idan Pick yordamida faqat plov va shashlikni olib, ShortMenu yarating.

// // - Type:
// type FoodMenu = {
//   plov: string,
//   shashlik: string,
//   lagmon: string,
//   samsa: string,
// };

// // - Code snippet:
// type ShortMenu = Pick<FoodMenu, "plov" | "shashlik">;

// const menu: ShortMenu = {
//   plov: "Osh",
//   shashlik: "Mol go‘shti",
// };
// // 2-masala
// // - Tushuntirish:
// // Alisher super qahramon kostyumidan faqat maska va peshona kiyimlarini tanlamoqchi.
// // HeroCostume type'idan Pick yordamida SelectedCostume yarating.

// // - Type:
// type HeroCostume = {
//   mask: string,
//   cape: string,
//   belt: string,
//   boots: string,
// };

// // - Code snippet:
// type SelectedCostume = Pick<HeroCostume, "mask" | "cape">;

// const costume: SelectedCostume = {
//   mask: "Qora niqob",
//   cape: "Qizil plash",
// };
// // 3-masala
// // - Tushuntirish:
// // Zulfiya bog'idan faqat atirgul va lolalarni tanlamoqchi.
// // Flowers type'idan Pick yordamida ChosenFlowers yarating.

// // - Type:
// type Flowers = {
//   rose: number,
//   tulip: number,
//   sunflower: number,
//   daisy: number,
// };

// // - Code snippet:
// type ChosenFlowers = Pick<Flowers, "rose" | "tulip">;

// const flowers: ChosenFlowers = {
//   rose: 10,
//   tulip: 5,
// };

// // 4-masala
// // - Tushuntirish:
// // Bobur sayohat rejasidan faqat Parij va Tokioni tanlamoqchi.
// // Destinations type'idan Pick yordamida SelectedDestinations yarating.

// // - Type:
// type Destinations = {
//   paris: boolean,
//   tokyo: boolean,
//   newYork: boolean,
//   london: boolean,
// };

// // - Code snippet:
// type SelectedDestinations = Pick<Destinations, "paris" | "tokyo">;

// const travel: SelectedDestinations = {
//   paris: true,
//   tokyo: false,
// };

// // 5-masala
// // - Tushuntirish:
// // Kamola kitoblar ro'yxatidan faqat roman va she'rlarni tanlamoqchi.
// // LibraryBooks type'idan Pick yordamida ChosenBooks yarating.

// // - Type:
// type LibraryBooks = {
//   novel: string,
//   poetry: string,
//   biography: string,
//   history: string,
// };

// // - Code snippet:
// type ChosenBooks = Pick<LibraryBooks, "novel" | "poetry">;

// const books: ChosenBooks = {
//   novel: "O‘tkan kunlar",
//   poetry: "She’rlar to‘plami",
// };
// // 6-masala
// // - Tushuntirish:
// // Sardor sport jihozlaridan faqat to'p va raketkani tanlamoqchi.
// // SportEquipment type'idan Pick yordamida SelectedEquipment yarating.

// // - Type:
// type SportEquipment = {
//   ball: string,
//   racket: string,
//   shoes: string,
//   gloves: string,
// };

// // - Code snippet:
// type SelectedEquipment = Pick<SportEquipment, "ball" | "racket">;

// const equipment: SelectedEquipment = {
//   ball: "Futbol to‘pi",
//   racket: "Tennis raketkasi",
// };
// // 7-masala
// // - Tushuntirish:
// // Madina ranglar ro'yxatidan faqat qizil va ko'kni tanlamoqchi.
// // ColorPalette type'idan Pick yordamida ChosenColors yarating.

// // - Type:
// type ColorPalette = {
//   red: string,
//   blue: string,
//   green: string,
//   yellow: string,
// };

// // - Code snippet:
// type ChosenColors = Pick<ColorPalette, "red" | "blue">;

// const colors: ChosenColors = {
//   red: "Qizil",
//   blue: "Ko‘k",
// };
// // 8-masala
// // - Tushuntirish:
// // Jasur musiqiy asboblardan faqat gitara va pianinoni tanlamoqchi.
// // MusicInstruments type'idan Pick yordamida SelectedInstruments yarating.

// // - Type:
// type MusicInstruments = {
//   guitar: string,
//   piano: string,
//   violin: string,
//   drum: string,
// };

// // - Code snippet:
// type SelectedInstruments = Pick<MusicInstruments, "guitar" | "piano">;

// const music: SelectedInstruments = {
//   guitar: "Akustik gitara",
//   piano: "Elektr pianino",
// };

// // 9-masala
// // - Tushuntirish:
// // Nigora filmlar ro'yxatidan faqat komediya va dramani tanlamoqchi.
// // MovieList type'idan Pick yordamida ChosenMovies yarating.

// // - Type:
// type MovieList = {
//   comedy: string,
//   drama: string,
//   action: string,
//   sciFi: string,
// };

// // - Code snippet:
// type ChosenMovies = Pick<MovieList, "comedy" | "drama">;

// const movies: ChosenMovies = {
//   comedy: "Home Alone",
//   drama: "Forrest Gump",
// };

// // 10-masala
// // - Tushuntirish:
// // Farrux hayvonlar ro'yxatidan faqat mushuk va itni tanlamoqchi.
// // PetList type'idan Pick yordamida ChosenPets yarating.

// // - Type:
// type PetList = {
//   cat: string,
//   dog: string,
//   bird: string,
//   fish: string,
// };

// // - Code snippet:
// type ChosenPets = Pick<PetList, "cat" | "dog">;

// const pets: ChosenPets = {
//   cat: "Mushuk",
//   dog: "It",
// };
