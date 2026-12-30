package dev.callipso.tour;

import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Fictional tours for development and demos, in Russian and English. Hotel names
 * are made up; any resemblance to real hotels is coincidental.
 */
@Component
class SampleTourProvider implements TourProvider {

    /** A piece of text in both site languages. */
    private record Text(String ru, String en) {
        String in(Lang lang) {
            return lang == Lang.EN ? en : ru;
        }
    }

    private record SampleTour(String id, String countryCode, Text resort, Text hotelName, int stars,
                              Text meal, Text departureCity, LocalDate departureDate, int nights,
                              int priceFrom, Text description) {

        Tour in(Lang lang) {
            return new Tour(id, countryCode, COUNTRIES.get(countryCode).in(lang), resort.in(lang),
                    hotelName.in(lang), stars, meal.in(lang), departureCity.in(lang), departureDate,
                    nights, priceFrom, null, description.in(lang));
        }
    }

    private static final Map<String, Text> COUNTRIES = Map.of(
            "TR", new Text("Турция", "Turkey"),
            "EG", new Text("Египет", "Egypt"),
            "AE", new Text("ОАЭ", "UAE"),
            "TH", new Text("Таиланд", "Thailand"),
            "RU", new Text("Россия", "Russia"));

    private static final Text ALL_INCLUSIVE = new Text("Всё включено", "All inclusive");
    private static final Text HALF_BOARD = new Text("Завтрак и ужин", "Half board");
    private static final Text BREAKFAST = new Text("Завтрак", "Breakfast");

    private static final Text MOSCOW = new Text("Москва", "Moscow");
    private static final Text ST_PETERSBURG = new Text("Санкт-Петербург", "St Petersburg");
    private static final Text KAZAN = new Text("Казань", "Kazan");
    private static final Text YEKATERINBURG = new Text("Екатеринбург", "Yekaterinburg");

    /** Latin hotel names are the same in both languages. */
    private static Text same(String name) {
        return new Text(name, name);
    }

    private static final List<SampleTour> TOURS = List.of(
            new SampleTour("tr-belek-1", "TR", new Text("Белек", "Belek"), same("Laguna Pearl Resort"), 5,
                    ALL_INCLUSIVE, MOSCOW, LocalDate.of(2027, 5, 14), 7, 142_000,
                    new Text("Первая линия, песчаный пляж, аквапарк и детский клуб.",
                            "Beachfront, sandy beach, water park and kids' club.")),
            new SampleTour("tr-kemer-1", "TR", new Text("Кемер", "Kemer"), same("Pine Hill Hotel"), 4,
                    ALL_INCLUSIVE, MOSCOW, LocalDate.of(2027, 5, 20), 10, 118_500,
                    new Text("Сосновый парк у подножия гор, галечный пляж в 300 м.",
                            "Pine park at the foot of the mountains, pebble beach 300 m away.")),
            new SampleTour("tr-side-1", "TR", new Text("Сиде", "Side"), same("Sunset Garden"), 3,
                    HALF_BOARD, ST_PETERSBURG, LocalDate.of(2027, 6, 2), 7, 76_900,
                    new Text("Небольшой семейный отель, до моря 5 минут пешком.",
                            "Small family hotel, a 5-minute walk to the sea.")),
            new SampleTour("eg-hurghada-1", "EG", new Text("Хургада", "Hurghada"), same("Coral Bay Club"), 5,
                    ALL_INCLUSIVE, MOSCOW, LocalDate.of(2027, 2, 10), 9, 131_000,
                    new Text("Собственный риф у пляжа — снорклинг прямо от отеля.",
                            "Its own house reef: snorkelling straight from the hotel beach.")),
            new SampleTour("eg-sharm-1", "EG", new Text("Шарм-эль-Шейх", "Sharm El Sheikh"),
                    same("Desert Rose Resort"), 4,
                    ALL_INCLUSIVE, KAZAN, LocalDate.of(2027, 3, 4), 7, 98_400,
                    new Text("Тихий залив, большой бассейн с подогревом зимой.",
                            "Quiet bay, large pool heated in winter.")),
            new SampleTour("ae-dubai-1", "AE", new Text("Дубай", "Dubai"), same("Marina Sky Hotel"), 4,
                    BREAKFAST, MOSCOW, LocalDate.of(2027, 1, 22), 6, 154_000,
                    new Text("Рядом с метро и набережной Марины, пляж в 10 минутах.",
                            "Next to the metro and Marina Walk, 10 minutes to the beach.")),
            new SampleTour("th-phuket-1", "TH", new Text("Пхукет", "Phuket"), same("Palm Lagoon Villas"), 4,
                    BREAKFAST, MOSCOW, LocalDate.of(2027, 2, 18), 11, 189_000,
                    new Text("Виллы с бассейнами в тропическом саду, пляж Ката рядом.",
                            "Pool villas in a tropical garden, close to Kata Beach.")),
            new SampleTour("ru-sochi-1", "RU", new Text("Сочи", "Sochi"),
                    new Text("Черноморский бриз", "Black Sea Breeze"), 4,
                    BREAKFAST, YEKATERINBURG, LocalDate.of(2027, 7, 1), 8, 87_300,
                    new Text("Обновлённые номера с видом на море, свой пляж.",
                            "Renovated sea-view rooms, private beach."))
    );

    @Override
    public List<Tour> findAll(Lang lang) {
        return TOURS.stream().map(t -> t.in(lang)).toList();
    }

    @Override
    public Optional<Tour> findById(String id, Lang lang) {
        return TOURS.stream().filter(t -> t.id().equals(id)).findFirst().map(t -> t.in(lang));
    }
}
