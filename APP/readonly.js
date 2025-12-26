// Readonly TypeScript’dagi utility type bo‘lib, u berilgan type ichidagi barcha maydonlarni o‘zgarmas qiladi.
// Readonly faqat birinchi darajadagi maydonlarga ta’sir qiladi. Agar ichida object bo‘lsa, ichki object maydonlarini o‘zgartirish mumkin bo‘ladi, agar uni ham Readonly qilishni istasangiz, deep readonly qilish kerak bo‘ladi.
// =============================================
// ================ Readonly =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol o'zining sevimli retseptlarini ro'yxatga oldi, lekin ularni hech kim o'zgartirishini xohlamaydi.
// Recipe type'ini Readonly yordamida LockedRecipe qiling.

// // - Type:
// type Recipe = {
//   soup: string,
//   salad: string,
//   dessert: string,
// };

// // - Code snippet:
// type LockedRecipe = Readonly<Recipe>;

// const recipe: LockedRecipe = {
//   soup: "Mastava",
//   salad: "Achchiq-chuchuk",
//   dessert: "Tort",
// };
// // 2-masala
// // - Tushuntirish:
// // Alisher o'zining sevimli kitoblarini do'konida ro'yxatga oldi, lekin ularni hech kim o'zgartirishini xohlamaydi.
// // Library type'ini Readonly yordamida FixedLibrary qiling.

// // - Type:
// type Library = {
//   fiction: string,
//   nonFiction: string,
//   science: string,
// };

// // - Code snippet:
// type FixedLibrary = Readonly<Library>;

// const library: FixedLibrary = {
//   fiction: "2007",
//   nonFiction: "Sapiens",
//   science: "Physics",
// };
// // 3-masala
// // - Tushuntirish:
// // Zulfiya o'zining bog'dagi o'simliklarni ro'yxatga oldi, lekin bu ro'yxat o'zgarmas bo'lishi kerak.
// // Plants type'ini Readonly yordamida LockedPlants qiling.

// // - Type:
// type Plants = {
//   cactus: number,
//   fern: number,
//   orchid: number,
// };

// // - Code snippet:
// type LockedPlants = Readonly<Plants>;

// const plants: LockedPlants = {
//   cactus: 3,
//   fern: 5,
//   orchid: 2,
// };
// // 4-masala
// // - Tushuntirish:
// // Bobur o'zining sayohat xaritasini tuzdi, lekin uni hech kim o'zgartirishini xohlamaydi.
// // Map type'ini Readonly yordamida FixedMap qiling.

// // - Type:
// type Map = {
//   europe: boolean,
//   asia: boolean,
//   africa: boolean,
// };

// // - Code snippet:
// type FixedMap = Readonly<Map>;

// const map: FixedMap = {
//   europe: true,
//   asia: true,
//   africa: false,
// };
// // 5-masala
// // - Tushuntirish:
// // Kamola o'zining sevimli darslarini ro'yxatga oldi, lekin bu ro'yxat o'zgarmas bo'lishi kerak.
// // Lessons type'ini Readonly yordamida LockedLessons qiling.

// // - Type:
// type Lessons = {
//   math: string,
//   history: string,
//   biology: string,
// };

// // - Code snippet:
// type LockedLessons = Readonly<Lessons>;

// const lessons: LockedLessons = {
//   math: "Algebra",
//   history: "Jahon tarixi",
//   biology: "Botanika",
// };
// // 6-masala
// // - Tushuntirish:
// // Sardor o'zining sport jihozlari ro'yxatini tuzdi, lekin uni o'zgartirishni xohlamaydi.
// // Gear type'ini Readonly yordamida FixedGear qiling.

// // - Type:
// type Gear = {
//   dumbbell: string,
//   yogaMat: string,
//   gloves: string,
// };

// // - Code snippet:
// type FixedGear = Readonly<Gear>;

// const gear: FixedGear = {
//   dumbbell: "10kg",
//   yogaMat: "Ko‘k",
//   gloves: "Sport qo‘lqop",
// };
// // 7-masala
// // - Tushuntirish:
// // Madina o'zining sevimli ranglar ro'yxatini tuzdi, lekin uni hech kim o'zgartirishini xohlamaydi.
// // Palette type'ini Readonly yordamida LockedPalette qiling.

// // - Type:
// type Palette = {
//   yellow: string,
//   purple: string,
//   orange: string,
// };

// // - Code snippet:
// type LockedPalette = Readonly<Palette>;

// const palette: LockedPalette = {
//   yellow: "Sariq",
//   purple: "Binafsha",
//   orange: "To‘q sariq",
// };
// // 8-masala
// // - Tushuntirish:
// // Jasur o'zining musiqiy asboblar ro'yxatini tuzdi, lekin uni o'zgarmas qilmoqchi.
// // MusicTools type'ini Readonly yordamida FixedMusicTools qiling.

// // - Type:
// type MusicTools = {
//   drum: string,
//   flute: string,
//   trumpet: string,
// };

// // - Code snippet:
// type FixedMusicTools = Readonly<MusicTools>;

// const music: FixedMusicTools = {
//   drum: "Baraban",
//   flute: "Fleyta",
//   trumpet: "Truba",
// };
// // 9-masala
// // - Tushuntirish:
// // Nigora o'zining sevimli filmlar ro'yxatini tuzdi, lekin uni o'zgartirishni xohlamaydi.
// // Films type'ini Readonly yordamida LockedFilms qiling.

// // - Type:
// type Films = {
//   thriller: string,
//   romance: string,
//   sciFi: string,
// };

// // - Code snippet:
// type LockedFilms = Readonly<Films>;

// const films: LockedFilms = {
//   thriller: "Se7en",
//   romance: "Titanic",
//   sciFi: "Interstellar",
// };

// // 10-masala
// // - Tushuntirish:
// // Farrux o'zining uy hayvonlari ro'yxatini tuzdi, lekin uni o'zgarmas qilmoqchi.
// // Pets type'ini Readonly yordamida FixedPets qiling.

// // - Type:
// type Pets = {
//   hamster: string,
//   rabbit: string,
//   fish: string,
// };

// // - Code snippet:
// type FixedPets = Readonly<Pets>;

// const pets: FixedPets = {
//   hamster: "Hammy",
//   rabbit: "Bunny",
//   fish: "Goldie",
// };
