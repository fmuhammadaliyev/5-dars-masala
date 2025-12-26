// Omit TypeScript’da bir type’dan ba’zi property’larni chiqarib tashlash uchun ishlatiladi.

// =============================================
// ================ Omit =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol taomlar ro'yxatidan lagmonni olib tashlamoqchi.
// FullMenu type'idan Omit yordamida NoLagmonMenu yarating.

// // - Type:
// type FullMenu = {
//   plov: string,
//   shashlik: string,
//   lagmon: string,
//   samsa: string,
// };

// // - Code snippet:
// type NoLagmonMenu = Omit<FullMenu, "lagmon">;

// const menu: NoLagmonMenu = {
//   plov: "Osh",
//   shashlik: "Qiyma shashlik",
//   samsa: "Go‘shtli",
// };
// // 2-masala
// // - Tushuntirish:
// // Alisher kostyumidan peshonani olib tashlamoqchi.
// // FullCostume type'idan Omit yordamida NoCapeCostume yarating.

// // - Type:
// type FullCostume = {
//   mask: string,
//   cape: string,
//   belt: string,
//   boots: string,
// };

// // - Code snippet:
// type NoCapeCostume = Omit<FullCostume, "cape">;

// const costume: NoCapeCostume = {
//   mask: "Qora niqob",
//   belt: "Kamar",
//   boots: "Etik",
// };

// // 3-masala
// // - Tushuntirish:
// // Zulfiya bog'idan kungaboqarni olib tashlamoqchi.
// // FullGarden type'idan Omit yordamida NoSunflowerGarden yarating.

// // - Type:
// type FullGarden = {
//   rose: number,
//   tulip: number,
//   sunflower: number,
//   daisy: number,
// };

// // - Code snippet:
// type NoSunflowerGarden = Omit<FullGarden, "sunflower">;

// const garden: NoSunflowerGarden = {
//   rose: 5,
//   tulip: 7,
//   daisy: 3,
// };
// // 4-masala
// // - Tushuntirish:
// // Bobur sayohat rejasidan Nyu-Yorkni olib tashlamoqchi.
// // FullTravel type'idan Omit yordamida NoNewYorkTravel yarating.

// // - Type:
// type FullTravel = {
//   paris: boolean,
//   tokyo: boolean,
//   newYork: boolean,
//   london: boolean,
// };

// // - Code snippet:
// type NoNewYorkTravel = Omit<FullTravel, "newYork">;

// const travel: NoNewYorkTravel = {
//   paris: true,
//   tokyo: false,
//   london: true,
// };

// // 5-masala
// // - Tushuntirish:
// // Kamola kitoblar ro'yxatidan tarixni olib tashlamoqchi.
// // FullBooks type'idan Omit yordamida NoHistoryBooks yarating.

// // - Type:
// type FullBooks = {
//   novel: string,
//   poetry: string,
//   biography: string,
//   history: string,
// };

// // - Code snippet:
// type NoHistoryBooks = Omit<FullBooks, "history">;

// const books: NoHistoryBooks = {
//   novel: "O‘tkan kunlar",
//   poetry: "She’rlar",
//   biography: "Steve Jobs",
// };
// // 6-masala
// // - Tushuntirish:
// // Sardor sport jihozlaridan qo'lqopni olib tashlamoqchi.
// // FullGear type'idan Omit yordamida NoGlovesGear yarating.

// // - Type:
// type FullGear = {
//   ball: string,
//   racket: string,
//   shoes: string,
//   gloves: string,
// };

// // - Code snippet:
// type NoGlovesGear = Omit<FullGear, "gloves">;

// const gear: NoGlovesGear = {
//   ball: "Futbol to‘pi",
//   racket: "Tennis raketkasi",
//   shoes: "Krossovka",
// };
// // 7-masala
// // - Tushuntirish:
// // Madina ranglar ro'yxatidan sariqni olib tashlamoqchi.
// // FullPalette type'idan Omit yordamida NoYellowPalette yarating.

// // - Type:
// type FullPalette = {
//   red: string,
//   blue: string,
//   green: string,
//   yellow: string,
// };

// // - Code snippet:
// type NoYellowPalette = Omit<FullPalette, "yellow">;

// const palette: NoYellowPalette = {
//   red: "Qizil",
//   blue: "Ko‘k",
//   green: "Yashil",
// };

// // 8-masala
// // - Tushuntirish:
// // Jasur musiqiy asboblardan barabanni olib tashlamoqchi.
// // FullInstruments type'idan Omit yordamida NoDrumInstruments yarating.

// // - Type:
// type FullInstruments = {
//   guitar: string,
//   piano: string,
//   violin: string,
//   drum: string,
// };

// // - Code snippet:
// type NoDrumInstruments = Omit<FullInstruments, "drum">;

// const instruments: NoDrumInstruments = {
//   guitar: "Akustik",
//   piano: "Elektr",
//   violin: "Skripka",
// };
// // 9-masala
// // - Tushuntirish:
// // Nigora filmlar ro'yxatidan ilmiy fantastikani olib tashlamoqchi.
// // FullMovies type'idan Omit yordamida NoSciFiMovies yarating.

// // - Type:
// type FullMovies = {
//   comedy: string,
//   drama: string,
//   action: string,
//   sciFi: string,
// };

// // - Code snippet:
// type NoSciFiMovies = Omit<FullMovies, "sciFi">;

// const movies: NoSciFiMovies = {
//   comedy: "Home Alone",
//   drama: "Forrest Gump",
//   action: "Avengers",
// };
// // 10-masala
// // - Tushuntirish:
// // Farrux hayvonlar ro'yxatidan baliqni olib tashlamoqchi.
// // FullPets type'idan Omit yordamida NoFishPets yarating.

// // - Type:
// type FullPets = {
//   cat: string,
//   dog: string,
//   bird: string,
//   fish: string,
// };

// // - Code snippet:
// type NoFishPets = Omit<FullPets, "fish">;

// const pets: NoFishPets = {
//   cat: "Mushuk",
//   dog: "It",
//   bird: "Qush",
// };
