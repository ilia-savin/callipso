package dev.callipso.tour;

import java.time.LocalDate;

/**
 * A tour in the catalog. Immutable: the data comes from {@link TourProvider}.
 *
 * @param priceFrom   "from" price in roubles for the whole tour; the agent confirms the exact price
 * @param imageUrl    may be null, the frontend then shows a placeholder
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
