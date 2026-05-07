const products = [
    // nutrition
    { id: 1, category: 'nutrition', title: "100% Whey Protein", price: 59.99, description: "Сывороточный протеин премиум-класса. 71 порция.", image: "https://www.optimumnutrition.com/cdn/shop/files/US-1111969.png?v=1765990608&width=2000", amount: 1 },
    { id: 2, category: 'nutrition', title: "Креатин Моногидрат", price: 24.99, description: "Чистый креатин для увеличения взрывной силы.", image: "https://muscleadd.com/cdn/shop/files/CreAdd-120Serv-600g-new.png?v=1763379568&width=600", amount: 1 },
    { id: 3, category: 'nutrition', title: "BCAA 2:1:1 Complex", price: 29.99, description: "Незаменимые аминокислоты для восстановления.", image: "https://humanperformance.lt/wp-content/uploads/2020/11/iconfit-bcaa211-amino-rugstys.jpg", amount: 1 },
    { id: 4, category: 'nutrition', title: "Pre-Workout Energy", price: 39.99, description: "Мощный предтрен для хардкорных тренировок.", image: "https://bunny-wp-pullzone-dzl1a511ov.b-cdn.net/wp-content/uploads/2025/06/hyperionx1_product.jpg", amount: 1 },
    { id: 5, category: 'nutrition', title: "Mass Gainer Pro", price: 49.99, description: "Гейнер с высоким содержанием углеводов для массы.", image: "https://vitaminof.ru/upload/iblock/4c3/g4kwbralenbcwby9ccxm714h28bpgdcz/NOXWGrmsx9.png", amount: 1 },
    { id: 6, category: 'nutrition', title: "Micellar Casein", price: 54.99, description: "Ночной протеин для медленного усвоения.", image: "https://whey.kz/wp-content/uploads/2020/06/bt-micellar-casein-908.jpg", amount: 1 },

    // snacks
    { id: 7, category: 'snacks', title: "Protein Bar Xtreme", price: 2.99, description: "Протеиновый батончик без сахара (20г белка).", image: "https://image.polleosport.com/https://polleostoragebasic.blob.core.windows.net/product-images/800x800-data/xtreme_bar_old_cologne.jpg?size=450", amount: 1 },
    { id: 8, category: 'snacks', title: "Арахисовая паста", price: 8.99, description: "Натуральная паста 100% арахис, без добавок.", image: "https://ecoshop.kz/cdn/shop/files/D0_A0_D0_A2-00001998.jpg?v=1769594506", amount: 1 },
    { id: 9, category: 'snacks', title: "Изотоник Isosport", price: 1.99, description: "Напиток для восстановления водно-солевого баланса.", image: "https://neopak.eu/wp-content/uploads/2026/01/3D-isosport_Guarana.png", amount: 1 },
    { id: 10, category: 'snacks', title: "Протеиновое печенье", price: 3.49, description: "Вкусный и полезный десерт для спортсменов.", image: "https://kz.myprotein.com/images?url=https://static.thcdn.com/productimg/original/11214994-9235295582141717.jpg&format=webp&auto=avif&crop=1100,1200,smart", amount: 1 },

    // gear
    { id: 11, category: 'gear', title: "Пояс атлетический", price: 34.99, description: "Кожаный пояс для жесткой фиксации спины при тяге.", image: "https://cdnkz.sportmaster.com/upload/mdm/media_content/resize/8e8/768_1024_7388/66429480299.jpg", amount: 1 },
    { id: 12, category: 'gear', title: "Набор гантелей 2x20кг", price: 120.00, description: "Разборные гантели с чугунными дисками.", image: "https://images.satu.kz/66314737_w1280_h640_66314737.jpg", amount: 1 },
    { id: 13, category: 'gear', title: "Спортивная сумка", price: 45.00, description: "Вместительная сумка с отделом для обуви.", image: "https://mad-btw.com/wp-content/uploads/2022/02/Frame-1.jpg", amount: 1 },
    { id: 14, category: 'gear', title: "Кистевые бинты", price: 14.99, description: "Надежная защита запястий при жиме лежа.", image: "https://images.satu.kz/85401893_w1280_h640_85401893.jpg", amount: 1 },
    { id: 15, category: 'gear', title: "Шейкер 700ml", price: 9.99, description: "Стильный шейкер с сеточкой для смешивания.", image: "https://ironadmin.ariesdev.kz/storage/products/gYuAfCb8aUCjSaRXUO8l9VgHIA9sUoqfpttLAqdX.png", amount: 1 },
    { id: 16, category: 'gear', title: "Лямки для тяги", price: 11.99, description: "Хлопковые лямки для усиления хвата.", image: "https://cdnkz.sportmaster.com/upload/mdm/media_content/resize/bec/768_1024_ba26/77424810299.jpg", amount: 1 }
];