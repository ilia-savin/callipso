package dev.callipso.tour;

import java.time.LocalDate;

/**
 * A tour in the catalog. Immutable: the data comes from {@link TourProvider}.
 *
 * Text fields (country, resort, meal, ...) are already in the requested language.
 *
 * @param countryCode ISO 3166 code, e.g. "TR"; stable across languages, used for filtering
 * @param priceFrom   "from" price in roubles for the whole tour; the agent confirms the exact price
 * @param imageUrl    may be null, the frontend then shows a placeholder
 */
public record Tour(
        String id,
        String countryCode,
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
