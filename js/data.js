const products = [
  {
    "title": "Орущий чел",
    "description": "Громкий товар для громких покупок. Орущий чел — идеальный выбор для тех, кто хочет выразить свои эмоции максимально громко.",
    "price": 2,
    "image": "images/products/product-1-640.jpg",
    "imageBase": "images/products/product-1",
    "alt": "Орущий чел — учебный товар: жёлтый мультяшный персонаж в камуфляжной каске",
    "badge": "Хит",
    "badgeClass": "product-card--discount",
    "specs": [
      [
        "Категория",
        "Учебные товары"
      ],
      [
        "Артикул",
        "SP-HIT-0001"
      ],
      [
        "Вес",
        "1 кг"
      ],
      [
        "Гарантия",
        "12 месяцев"
      ],
      [
        "Наличие",
        "В наличии на складе"
      ]
    ],
    "id": 1,
    "category": "hit",
    "isAvailable": true,
    "rating": 4.7
  },
  {
    "title": "Как я после 15 октября",
    "description": "Состояние, знакомое каждому. Товар для тех, кто понимает и ценит учебную нагрузку середины семестра.",
    "price": 890,
    "image": "images/products/product-2-640.jpg",
    "imageBase": "images/products/product-2",
    "alt": "Как я после 15 октября — учебный товар: удивлённый молодой человек в очках рядом с надписью 2pp",
    "badge": "Новинка",
    "badgeClass": "product-card--new",
    "specs": [
      [
        "Категория",
        "Учебные товары"
      ],
      [
        "Артикул",
        "SP-NEW-0002"
      ],
      [
        "Вес",
        "0,8 кг"
      ],
      [
        "Гарантия",
        "12 месяцев"
      ],
      [
        "Наличие",
        "Под заказ, 3 дня"
      ]
    ],
    "id": 2,
    "category": "new",
    "isAvailable": true,
    "rating": 4.7
  },
  {
    "title": "Угарный пхп чувак",
    "description": "Товар для настоящих backend-разработчиков. PHP — это не диагноз, это образ жизни.",
    "price": 999,
    "image": "images/products/product-3-640.jpg",
    "imageBase": "images/products/product-3",
    "alt": "Угарный пхп чувак — учебный товар: слон в свитере работает за ноутбуком в кафе",
    "badge": "Выбор редакции",
    "badgeClass": "product-card--featured",
    "specs": [
      [
        "Категория",
        "Учебные товары"
      ],
      [
        "Артикул",
        "SP-BACK-0003"
      ],
      [
        "Вес",
        "1,2 кг"
      ],
      [
        "Гарантия",
        "12 месяцев"
      ],
      [
        "Наличие",
        "В наличии на складе"
      ]
    ],
    "id": 3,
    "category": "featured",
    "isAvailable": true,
    "rating": 4.7
  },
  {
    "title": "Орущий чел — мини",
    "description": "Компактная версия первого товара.",
    "price": 150,
    "image": "images/products/product-1-640.jpg",
    "imageBase": "images/products/product-1",
    "alt": "Орущий чел — мини",
    "badge": "Хит",
    "badgeClass": "product-card--discount",
    "specs": [
      [
        "Категория",
        "Хиты"
      ],
      [
        "Артикул",
        "SP-4"
      ],
      [
        "Наличие",
        "В наличии"
      ]
    ],
    "id": 4,
    "category": "hit",
    "isAvailable": true,
    "rating": 4.5
  },
  {
    "title": "15 октября — открытка",
    "description": "Открытка на память о середине семестра.",
    "price": 250,
    "image": "images/products/product-2-640.jpg",
    "imageBase": "images/products/product-2",
    "alt": "15 октября — открытка",
    "badge": "Новинка",
    "badgeClass": "product-card--new",
    "specs": [
      [
        "Категория",
        "Новинки"
      ],
      [
        "Артикул",
        "SP-5"
      ],
      [
        "Наличие",
        "В наличии"
      ]
    ],
    "id": 5,
    "category": "new",
    "isAvailable": true,
    "rating": 4.5
  },
  {
    "title": "PHP — наклейка",
    "description": "Наклейка для ноутбука с иллюстрацией из каталога.",
    "price": 120,
    "image": "images/products/product-3-640.jpg",
    "imageBase": "images/products/product-3",
    "alt": "PHP — наклейка",
    "badge": "Выбор редакции",
    "badgeClass": "product-card--featured",
    "specs": [
      [
        "Категория",
        "Выбор редакции"
      ],
      [
        "Артикул",
        "SP-6"
      ],
      [
        "Наличие",
        "В наличии"
      ]
    ],
    "id": 6,
    "category": "featured",
    "isAvailable": true,
    "rating": 4.5
  },
  {
    "title": "Орущий чел — постер",
    "description": "Постер с персонажем первого товара.",
    "price": 490,
    "image": "images/products/product-1-640.jpg",
    "imageBase": "images/products/product-1",
    "alt": "Орущий чел — постер",
    "badge": "Хит",
    "badgeClass": "product-card--discount",
    "specs": [
      [
        "Категория",
        "Хиты"
      ],
      [
        "Артикул",
        "SP-7"
      ],
      [
        "Наличие",
        "В наличии"
      ]
    ],
    "id": 7,
    "category": "hit",
    "isAvailable": true,
    "rating": 4.5
  },
  {
    "title": "15 октября — постер",
    "description": "Постер для учебного уголка.",
    "price": 590,
    "image": "images/products/product-2-640.jpg",
    "imageBase": "images/products/product-2",
    "alt": "15 октября — постер",
    "badge": "Новинка",
    "badgeClass": "product-card--new",
    "specs": [
      [
        "Категория",
        "Новинки"
      ],
      [
        "Артикул",
        "SP-8"
      ],
      [
        "Наличие",
        "В наличии"
      ]
    ],
    "id": 8,
    "category": "new",
    "isAvailable": true,
    "rating": 4.5
  },
  {
    "title": "PHP — постер",
    "description": "Постер с иллюстрацией для разработчиков.",
    "price": 650,
    "image": "images/products/product-3-640.jpg",
    "imageBase": "images/products/product-3",
    "alt": "PHP — постер",
    "badge": "Выбор редакции",
    "badgeClass": "product-card--featured",
    "specs": [
      [
        "Категория",
        "Выбор редакции"
      ],
      [
        "Артикул",
        "SP-9"
      ],
      [
        "Наличие",
        "Нет в наличии"
      ]
    ],
    "id": 9,
    "category": "featured",
    "isAvailable": false,
    "rating": 4.5
  }
];
const categoryLabels = {"hit":"Хиты","new":"Новинки","featured":"Выбор редакции"};
