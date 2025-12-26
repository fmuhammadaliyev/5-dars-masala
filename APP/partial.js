// Partial TypeScript’da bir type’dagi barcha property’larni optional qilish uchun ishlatiladi.

// =============================================
// ================ Partial =================
// =============================================

// // 1-masala
// // - Tushuntirish:
// // Oyjamolning sevimli taomlari ro'yxati bor, lekin u ba'zida faqat bitta taomni tanlaydi.
// // Food degan type ichidagi barcha qiymatlarni optional qilish uchun Partial ishlatib, FlexibleFood nomli type yarating.

// // - Type:
// type Food = {
//   plov: string,
//   shashlik: string,q
//   lagmon: string,
// };

// type FlexibleFood = Partial<Food>;

// const food: FlexibleFood = {
//   plov: "Osh",
// };

// // 2-masala
// // - Tushuntirish:
// // Alisher o'zining super qahramon kostyumini yaratmoqchi, lekin u faqat ba'zi qismlarni kiyishi mumkin.
// // Costume type'ini Partial yordamida FlexibleCostume qiling.

// // - Type:
// type Costume = {
//   mask: string,
//   cape: string,
//   boots: string,
// };

// // - Code snippet:
// type FlexibleCostume = Partial<Costume>;

// const costume: FlexibleCostume = {
//   mask: "Qora maska",
// };

// // 3-masala
// // - Tushuntirish:
// // Zulfiya bog'ida turli xil gullarni ekadi, lekin har doim hammasini ekish shart emas.
// // Garden type'ini Partial yordamida OptionalGarden qiling.

// // - Type:
// type Garden = {
//   rose: number,
//   tulip: number,
//   sunflower: number,
// };

// // - Code snippet:
// type OptionalGarden = Partial<Garden>;

// const garden: OptionalGarden = {
//   rose: 5,
// };
// // 4-masala
// // - Tushuntirish:
// // Bobur o'zining sayohat rejasini tuzmoqda, lekin u faqat ba'zi joylarni ziyorat qilishi mumkin.
// // TravelPlan type'ini Partial yordamida FlexibleTravel qiling.

// // - Type:
// type TravelPlan = {
//   paris: boolean,
//   tokyo: boolean,
//   newYork: boolean,
// };

// // - Code snippet:
// type FlexibleTravel = Partial<TravelPlan>;

// const travel: FlexibleTravel = {
//   paris: true,
// };
// // 5-masala
// // - Tushuntirish:
// // Kamola o'zining sevimli kitoblarini ro'yxatga olmoqda, lekin u faqat ba'zi kitoblarni kiritishi mumkin.
// // Books type'ini Partial yordamida OptionalBooks qiling.

// // - Type:
// type Books = {
//   novel: string,
//   biography: string,
//   poetry: string,
// };

// // - Code snippet:
// type OptionalBooks = Partial<Books>;

// const books: OptionalBooks = {
//   novel: "Bahor qaytmaydi oaim oqigan kitob ",
// };
// // 6-masala
// // - Tushuntirish:
// // Sardor o'zining sport jihozlari ro'yxatini tuzmoqda, lekin u faqat ba'zi jihozlarni ishlatishi mumkin.
// // SportGear type'ini Partial yordamida FlexibleGear qiling.

// // - Type:
// type SportGear = {
//   ball: string,
//   racket: string,
//   shoes: string,
// };

// // - Code snippet:
// type FlexibleGear = Partial<SportGear>;

// const gear: FlexibleGear = {
//   ball: "shoes",
// };

// // 7-masala
// // - Tushuntirish:
// // Madina o'zining sevimli ranglarini tanlamoqda, lekin u faqat ba'zi ranglarni ishlatishi mumkin.
// // Colors type'ini Partial yordamida OptionalColors qiling.

// // - Type:
// type Colors = {
//   red: string,
//   blue: string,
//   green: string,
// };

// // - Code snippet:
// type OptionalColors = Partial<Colors>;

// const colors: OptionalColors = {
//   red: "gren",
// };
// // 8-masala
// // - Tushuntirish:
// // Jasur o'zining musiqiy asboblarini ro'yxatga olmoqda, lekin u faqat ba'zilarini chalishi mumkin.
// // Instruments type'ini Partial yordamida FlexibleInstruments qiling.

// // - Type:
// type Instruments = {
//   guitar: string,
//   piano: string,
//   violin: string,
// };

// // - Code snippet:
// type FlexibleInstruments = Partial<Instruments>;

// const instruments: FlexibleInstruments = {
//   guitar: "gitara",
// };

// // 9-masala
// // - Tushuntirish:
// // Nigora o'zining sevimli filmlarini ro'yxatga olmoqda, lekin u faqat ba'zi filmlarni kiritadi.
// // Movies type'ini Partial yordamida OptionalMovies qiling.

// // - Type:
// type Movies = {
//   action: string,
//   comedy: string,
//   drama: string,
// };

// // - Code snippet:
// type OptionalMovies = Partial<Movies>;

// const movies: OptionalMovies = {
//   comedy: "qvz",
// };
// // 10-masala
// // - Tushuntirish:
// // Farrux o'zining sevimli hayvonlarini ro'yxatga olmoqda, lekin u faqat ba'zi hayvonlarni kiritadi.
// // Animals type'ini Partial yordamida FlexibleAnimals qiling.

// // - Type:
// type Animals = {
//   cat: string,
//   dog: string,
//   bird: string,
// };

// // - Code snippet:
// type FlexibleAnimals = Partial<Animals>;

// const Animals: FlexibleAnimals = {
//   cat: "mshq",
// };
