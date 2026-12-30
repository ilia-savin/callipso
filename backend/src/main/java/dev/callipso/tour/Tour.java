package dev.callipso.tour;

import java.time.LocalDate;

/**
 * Тур в каталоге. Неизменяемый: данные приходят из {@link TourProvider}.
 *
 * @param priceFrom   цена «от», в рублях за весь тур; точную цену подтверждает менеджер
 * @param imageUrl    может быть null — тогда фронтенд показывает заглушку
 */
public record Tour(
        String id,
        String country,
        String resort,
        String hotelName,
        int stars,
        String meal,
        String departureCity,
        LocalDate departureDate,
        int nights,
        int priceFrom,
        String imageUrl,
        String shortDescription
) {
}
