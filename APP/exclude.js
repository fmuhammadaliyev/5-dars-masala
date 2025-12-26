// Exclude TypeScript’da Extractning aksidir: bir type’dan ma’lum qiymatlarni chiqarib tashlash uchun ishlatiladi.

// =============================================
// ================ Exclude =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol taomlar ro'yxatidan lagmonni chiqarib tashlamoqchi.
// FoodUnion type'idan Exclude yordamida NoLagmon yarating.

// // - Type:
// type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

// // - Code snippet:
// type NoLagmon = Exclude<FoodUnion, "lagmon">;

// // 2-masala
// // - Tushuntirish:
// // Alisher kostyum qismlaridan peshonani chiqarib tashlamoqchi.
// // CostumeUnion type'idan Exclude yordamida NoCape yarating.

// // - Type:
// type CostumeUnion = "mask" | "cape" | "belt" | "boots";

// // - Code snippet:
// type NoCape = Exclude<CostumeUnion, "cape">;

// // 3-masala
// // - Tushuntirish:
// // Zulfiya gullardan kungaboqarni chiqarib tashlamoqchi.
// // FlowerUnion type'idan Exclude yordamida NoSunflower yarating.

// // - Type:
// type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

// // - Code snippet:
// type NoSunflower = Exclude<FlowerUnion, "sunflower">;

// // 4-masala
// // - Tushuntirish:
// // Bobur sayohat joylaridan Nyu-Yorkni chiqarib tashlamoqchi.
// // TravelUnion type'idan Exclude yordamida NoNewYork yarating.

// // - Type:
// type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

// // - Code snippet:
// type NoNewYork = Exclude<TravelUnion, "newYork">;

// // 5-masala
// // - Tushuntirish:
// // Kamola kitob turlaridan tarixni chiqarib tashlamoqchi.
// // BookUnion type'idan Exclude yordamida NoHistory yarating.

// // - Type:
// type BookUnion = "novel" | "poetry" | "biography" | "history";

// // - Code snippet:
// type NoHistory = Exclude<BookUnion, "history">;

// // 6-masala
// // - Tushuntirish:
// // Sardor sport jihozlaridan qo'lqopni chiqarib tashlamoqchi.
// // GearUnion type'idan Exclude yordamida NoGloves yarating.

// // - Type:
// type GearUnion = "ball" | "racket" | "shoes" | "gloves";

// // - Code snippet:
// type NoGloves = Exclude<GearUnion, "gloves">;

// // 7-masala
// // - Tushuntirish:
// // Madina ranglardan sariqni chiqarib tashlamoqchi.
// // ColorUnion type'idan Exclude yordamida NoYellow yarating.

// // - Type:
// type ColorUnion = "red" | "blue" | "green" | "yellow";

// // - Code snippet:
// type NoYellow = Exclude<ColorUnion, "yellow">;

// // 8-masala
// // - Tushuntirish:
// // Jasur musiqiy asboblardan barabanni chiqarib tashlamoqchi.
// // InstrumentUnion type'idan Exclude yordamida NoDrum yarating.

// // - Type:
// type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

// // - Code snippet:
// type NoDrum = Exclude<InstrumentUnion, "drum">;

// // 9-masala
// // - Tushuntirish:
// // Nigora filmlardan ilmiy fantastikani chiqarib tashlamoqchi.
// // MovieUnion type'idan Exclude yordamida NoSciFi yarating.

// // - Type:
// type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

// // - Code snippet:
// type NoSciFi = Exclude<MovieUnion, "sciFi">;

// // 10-masala
// // - Tushuntirish:
// // Farrux hayvonlardan baliqni chiqarib tashlamoqchi.
// // PetUnion type'idan Exclude yordamida NoFish yarating.

// // - Type:
// type PetUnion = "cat" | "dog" | "bird" | "fish";

// // - Code snippet:
// type NoFish = Exclude<PetUnion, "fish">;
