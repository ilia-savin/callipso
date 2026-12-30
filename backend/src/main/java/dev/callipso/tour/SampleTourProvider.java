package dev.callipso.tour;

import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Fictional tours for development and demos. Hotel names are made up;
 * any resemblance to real hotels is coincidental.
 */
@Component
class SampleTourProvider implements TourProvider {

    private static final List<Tour> TOURS = List.of(
            new Tour("tr-belek-1", "Турция", "Белек", "Laguna Pearl Resort", 5, "Всё включено",
                    "Москва", LocalDate.of(2027, 5, 14), 7, 142_000, null,
                    "Первая линия, песчаный пляж, аквапарк и детский клуб."),
            new Tour("tr-kemer-1", "Турция", "Кемер", "Pine Hill Hotel", 4, "Всё включено",
                    "Москва", LocalDate.of(2027, 5, 20), 10, 118_500, null,
                    "Сосновый парк у подножия гор, галечный пляж в 300 м."),
            new Tour("tr-side-1", "Турция", "Сиде", "Sunset Garden", 3, "Завтрак и ужин",
                    "Санкт-Петербург", LocalDate.of(2027, 6, 2), 7, 76_900, null,
                    "Небольшой семейный отель, до моря 5 минут пешком."),
            new Tour("eg-hurghada-1", "Египет", "Хургада", "Coral Bay Club", 5, "Всё включено",
                    "Москва", LocalDate.of(2027, 2, 10), 9, 131_000, null,
                    "Собственный риф у пляжа — снорклинг прямо от отеля."),
            new Tour("eg-sharm-1", "Египет", "Шарм-эль-Шейх", "Desert Rose Resort", 4, "Всё включено",
                    "Казань", LocalDate.of(2027, 3, 4), 7, 98_400, null,
                    "Тихий залив, большой бассейн с подогревом зимой."),
            new Tour("ae-dubai-1", "ОАЭ", "Дубай", "Marina Sky Hotel", 4, "Завтрак",
                    "Москва", LocalDate.of(2027, 1, 22), 6, 154_000, null,
                    "Рядом с метро и набережной Марины, пляж в 10 минутах."),
            new Tour("th-phuket-1", "Таиланд", "Пхукет", "Palm Lagoon Villas", 4, "Завтрак",
                    "Москва", LocalDate.of(2027, 2, 18), 11, 189_000, null,
                    "Виллы с бассейнами в тропическом саду, пляж Ката рядом."),
            new Tour("ru-sochi-1", "Россия", "Сочи", "Черноморский бриз", 4, "Завтрак",
                    "Екатеринбург", LocalDate.of(2027, 7, 1), 8, 87_300, null,
                    "Обновлённые номера с видом на море, свой пляж.")
    );

    @Override
    public List<Tour> findAll() {
        return TOURS;
    }

    @Override
    public Optional<Tour> findById(String id) {
        return TOURS.stream().filter(t -> t.id().equals(id)).findFirst();
    }
}
