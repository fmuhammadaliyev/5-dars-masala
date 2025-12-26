// Extract TypeScript’da bir type’dan faqat ma’lum qiymatlarni ajratib olish uchun ishlatiladi.

// =============================================
// // ================ Extract =================
// // =============================================

// // 1-masala
// // - Tushuntirish:
// // Oyjamol taomlar ro'yxatidan faqat plov va shashlikni tanlamoqchi.
// // FoodUnion type'idan Extract yordamida OnlyPlovShashlik yarating.

// // - Type:
// type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

// // - Code snippet:
// type OnlyPlovShashlik = Extract<FoodUnion, "plov" | "shashlik">;

// // 2-masala
// // - Tushuntirish:
// // Alisher kostyum qismlaridan faqat maska va peshonani tanlamoqchi.
// // CostumeUnion type'idan Extract yordamida OnlyMaskCape yarating.

// // - Type:
// type CostumeUnion = "mask" | "cape" | "belt" | "boots";

// // - Code snippet:
// type OnlyMaskCape = Extract<CostumeUnion, "mask" | "cape">;

// // 3-masala
// // - Tushuntirish:
// // Zulfiya gullardan faqat atirgul va lolani tanlamoqchi.
// // FlowerUnion type'idan Extract yordamida OnlyRoseTulip yarating.

// // - Type:
// type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

// // - Code snippet:
// type OnlyRoseTulip = Extract<FlowerUnion, "rose" | "tulip">;

// // 4-masala
// // - Tushuntirish:
// // Bobur sayohat joylaridan faqat Parij va Tokioni tanlamoqchi.
// // TravelUnion type'idan Extract yordamida OnlyParisTokyo yarating.

// // - Type:
// type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

// // - Code snippet:
// type OnlyParisTokyo = Extract<TravelUnion, "paris" | "tokyo">;

// // 5-masala
// // - Tushuntirish:
// // Kamola kitob turlaridan faqat roman va she'rlarni tanlamoqchi.
// // BookUnion type'idan Extract yordamida OnlyNovelPoetry yarating.

// // - Type:
// type BookUnion = "novel" | "poetry" | "biography" | "history";

// // - Code snippet:
// type OnlyNovelPoetry = Extract<BookUnion, "novel" | "poetry">;

// // 6-masala
// // - Tushuntirish:
// // Sardor sport jihozlaridan faqat to'p va raketkani tanlamoqchi.
// // GearUnion type'idan Extract yordamida OnlyBallRacket yarating.

// // - Type:
// type GearUnion = "ball" | "racket" | "shoes" | "gloves";

// // - Code snippet:
// type OnlyBallRacket = Extract<GearUnion, "ball" | "racket">;

// // 7-masala
// // - Tushuntirish:
// // Madina ranglardan faqat qizil va ko'kni tanlamoqchi.
// // ColorUnion type'idan Extract yordamida OnlyRedBlue yarating.

// // - Type:
// type ColorUnion = "red" | "blue" | "green" | "yellow";

// // - Code snippet:
// type OnlyRedBlue = Extract<ColorUnion, "red" | "blue">;

// // 8-masala
// // - Tushuntirish:
// // Jasur musiqiy asboblardan faqat gitara va pianinoni tanlamoqchi.
// // InstrumentUnion type'idan Extract yordamida OnlyGuitarPiano yarating.

// // - Type:
// type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

// // - Code snippet:
// type OnlyGuitarPiano = Extract<InstrumentUnion, "guitar" | "piano">;

// // 9-masala
// // - Tushuntirish:
// // Nigora filmlardan faqat komediya va dramani tanlamoqchi.
// // MovieUnion type'idan Extract yordamida OnlyComedyDrama yarating.

// // - Type:
// type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

// // - Code snippet:
// type OnlyComedyDrama = Extract<MovieUnion, "comedy" | "drama">;

// // 10-masala
// // - Tushuntirish:
// // Farrux hayvonlardan faqat mushuk va itni tanlamoqchi.
// // PetUnion type'idan Extract yordamida OnlyCatDog yarating.

// // - Type:
// type PetUnion = "cat" | "dog" | "bird" | "fish";

// // - Code snippet:
// type OnlyCatDog = Extract<PetUnion, "cat" | "dog">;
