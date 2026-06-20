export type CarStatus = "available" | "sold";

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  body: string;
  type: string;
  power: string; // «416 л.с.»
  price: string;
  status: CarStatus;
  image: string;
  description: string;
}

const img = (n: string) => `${import.meta.env.BASE_URL}fig/car-${n}.jpg`;

/** Каталог точно по макету Figma (фрейм 191:1845) — 12 авто, одно продано. */
export const cars: Car[] = [
  { id: "1", brand: "AC Cobra", model: "AC Cobra Mk III", year: 1965, body: "Кабриолет", type: "Кабриолет", power: "416 л.с.", price: "По запросу", status: "available", image: img("01"),
    description: "Легендарный британо-американский родстер с двигателем V8. Бескомпромиссная мощность в лёгком алюминиевом кузове." },
  { id: "2", brand: "Bentley", model: "Bentley S II", year: 1962, body: "Седан", type: "Седан", power: "200 л.с.", price: "По запросу", status: "available", image: img("02"),
    description: "Воплощение британской роскоши с двигателем V8 6.2. Ручная сборка, кожа и дерево в оригинальном исполнении." },
  { id: "3", brand: "Morgan", model: "Morgan Plus 4", year: 1962, body: "Кабриолет", type: "Кабриолет", power: "106 л.с.", price: "По запросу", status: "available", image: img("03"),
    description: "Классический английский родстер ручной работы. Деревянный каркас кузова и характерный довоенный силуэт." },
  { id: "4", brand: "Ferrari", model: "Ferrari 250 GT Berlinetta LWB", year: 1959, body: "Купе", type: "Купе", power: "240 л.с.", price: "По запросу", status: "available", image: img("04"),
    description: "Одна из самых желанных Ferrari в истории. Длиннобазное купе с легендарным мотором V12 Colombo." },
  { id: "5", brand: "Mercedes-Benz", model: "Mercedes-Benz 190 SL R121", year: 1958, body: "Кабриолет", type: "Кабриолет", power: "105 л.с.", price: "По запросу", status: "available", image: img("05"),
    description: "Элегантный родстер, младший брат 300 SL. Изящные линии и комфорт для неспешных прогулок с открытым верхом." },
  { id: "6", brand: "Chevrolet", model: "Chevrolet Chevelle II", year: 1970, body: "Купе", type: "Купе", power: "330 л.с.", price: "По запросу", status: "available", image: img("06"),
    description: "Икона эпохи маслкаров. Мощный V8 big-block и узнаваемый агрессивный силуэт американского купе." },
  { id: "7", brand: "Chevrolet", model: "Chevrolet Corvette C1", year: 1958, body: "Кабриолет", type: "Кабриолет", power: "150 л.с.", price: "По запросу", status: "available", image: img("07"),
    description: "Первое поколение американской легенды. Стеклопластиковый кузов и хромированные акценты золотой эпохи." },
  { id: "8", brand: "Porsche", model: "Porsche 914", year: 1972, body: "Купе", type: "Купе", power: "110 л.с.", price: "По запросу", status: "available", image: img("08"),
    description: "Среднемоторное купе-тарга совместной разработки Porsche и VW. Точная управляемость и редкий силуэт." },
  { id: "9", brand: "Chevrolet", model: "Chevrolet Camaro I", year: 1968, body: "Купе", type: "Купе", power: "330 л.с.", price: "По запросу", status: "available", image: img("09"),
    description: "Первое поколение Camaro — ответ Chevrolet на Mustang. Чистый маслкар-силуэт и характерный рык V8." },
  { id: "10", brand: "Lancia", model: "Lancia Rally 037", year: 1982, body: "Купе", type: "Купе", power: "205 л.с.", price: "По запросу", status: "available", image: img("10"),
    description: "Последний заднеприводный чемпион ралли Группы B. Компрессорный мотор и кузов из кевлара." },
  { id: "11", brand: "Lamborghini", model: "Lamborghini Diablo", year: 1991, body: "Купе", type: "Купе", power: "492 л.с.", price: "По запросу", status: "sold", image: img("11"),
    description: "Суперкар девяностых с двигателем V12 и дверьми-ножницами. Максимальная скорость свыше 325 км/ч." },
  { id: "12", brand: "Porsche", model: "Porsche 911 GT1 996", year: 1997, body: "Купе", type: "Купе", power: "536 л.с.", price: "По запросу", status: "available", image: img("12"),
    description: "Омологационный гоночный болид для дорог. Победитель Ле-Мана в облике уличного 911 — предельная редкость." },
];

export const getCarById = (id: string | undefined): Car | undefined =>
  cars.find((c) => c.id === id);

export const statusLabel: Record<CarStatus, string> = {
  available: "Продаётся",
  sold: "Продано",
};

export const carTypes = ["Все типы", "Седан", "Купе", "Кабриолет", "Родстер"];
export const carBrands = ["Все марки", "AC Cobra", "Bentley", "Morgan", "Ferrari", "Mercedes-Benz", "Chevrolet", "Porsche", "Lancia", "Lamborghini"];
export const carBodies = ["Любой кузов", "Седан", "Купе", "Кабриолет", "Родстер"];
