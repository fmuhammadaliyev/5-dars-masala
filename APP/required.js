// Required TypeScript’dagi utility type bo‘lib, u berilgan type ichidagi barcha optional (?) maydonlarni majburiy qiladi.

// // // =============================================
// // // ================ Required =================
// // // =============================================

// // // 1-masala
// // // - Tushuntirish:
// // // Oyjamol taomlar ro'yxatidagi barcha maydonlarni majburiy qilmoqchi.
// // // OptionalMenu type'idan Required yordamida FullMenu yarating.

// // // - Type:
// // type OptionalMenu = {
// //   plov?: string,
// //   shashlik?: string,
// //   lagmon?: string,
// // };

// // // - Code snippet:
// // type FullMenu = Required<OptionalMenu>;

// // // 2-masala
// // // - Tushuntirish:
// // // Alisher kostyumidagi barcha qismlarni majburiy qilmoqchi.
// // // OptionalCostume type'idan Required yordamida CompleteCostume yarating.

// // // - Type:
// // type OptionalCostume = {
// //   mask?: string,
// //   cape?: string,
// //   boots?: string,
// // };

// // // - Code snippet:
// // type CompleteCostume = Required<OptionalCostume>;

// // // 3-masala
// // // - Tushuntirish:
// // // Zulfiya bog'idagi gullarni majburiy qilmoqchi.
// // // OptionalGarden type'idan Required yordamida FullGarden yarating.

// // // - Type:
// // type OptionalGarden = {
// //   rose?: number,
// //   tulip?: number,
// //   sunflower?: number,
// // };

// // // - Code snippet:
// // type FullGarden = Required<OptionalGarden>;

// // // 4-masala
// // // - Tushuntirish:
// // // Bobur sayohat rejasidagi barcha joylarni majburiy qilmoqchi.
// // // OptionalTravel type'idan Required yordamida CompleteTravel yarating.

// // // - Type:
// // type OptionalTravel = {
// //   paris?: boolean,
// //   tokyo?: boolean,
// //   newYork?: boolean,
// // };

// // // - Code snippet:
// // type CompleteTravel = Required<OptionalTravel>;

// // // 5-masala
// // // - Tushuntirish:
// // // Kamola kitoblar ro'yxatidagi barcha turlarni majburiy qilmoqchi.
// // // OptionalBooks type'idan Required yordamida FullBooks yarating.

// // // - Type:
// // type OptionalBooks = {
// //   novel?: string,
// //   poetry?: string,
// //   biography?: string,
// // };

// // // - Code snippet:
// // type FullBooks = Required<OptionalBooks>;

// // // 6-masala
// // // - Tushuntirish:
// // // Sardor sport jihozlarini majburiy qilmoqchi.
// // // OptionalGear type'idan Required yordamida CompleteGear yarating.

// // // - Type:
// // type OptionalGear = {
// //   ball?: string,
// //   racket?: string,
// //   shoes?: string,
// // };

// // // - Code snippet:
// // type CompleteGear = Required<OptionalGear>;

// // // 7-masala
// // // - Tushuntirish:
// // // Madina ranglar ro'yxatidagi barcha ranglarni majburiy qilmoqchi.
// // // OptionalPalette type'idan Required yordamida FullPalette yarating.

// // // - Type:
// // type OptionalPalette = {
// //   red?: string,
// //   blue?: string,
// //   green?: string,
// // };

// // // - Code snippet:
// // type FullPalette = Required<OptionalPalette>;

// // // 8-masala
// // // - Tushuntirish:
// // // Jasur musiqiy asboblarni majburiy qilmoqchi.
// // // OptionalInstruments type'idan Required yordamida CompleteInstruments yarating.

// // // - Type:
// // type OptionalInstruments = {
// //   guitar?: string,
// //   piano?: string,
// //   violin?: string,
// // };

// // // - Code snippet:
// // type CompleteInstruments = Required<OptionalInstruments>;

// // // 9-masala
// // // - Tushuntirish:
// // // Nigora filmlar ro'yxatidagi barcha turlarni majburiy qilmoqchi.
// // // OptionalMovies type'idan Required yordamida FullMovies yarating.

// // // - Type:
// // type OptionalMovies = {
// //   comedy?: string,
// //   drama?: string,
// //   action?: string,
// // };

// // // - Code snippet:
// // type FullMovies = Required<OptionalMovies>;

// // // 10-masala
// // // - Tushuntirish:
// // // Farrux hayvonlar ro'yxatidagi barcha hayvonlarni majburiy qilmoqchi.
// // // OptionalPets type'idan Required yordamida FullPets yarating.

// // // - Type:
// // type OptionalPets = {
// //   cat?: string,
// //   dog?: string,
// //   bird?: string,
// // };

// // // - Code snippet:
// // type FullPets = Required<OptionalPets>;
