package dev.callipso.tour;

import java.util.List;
import java.util.Optional;

/**
 * Source of tours. The rest of the code depends only on this interface,
 * so the sample data can be replaced with Tourvisor or a database
 * without touching controllers or the frontend.
 */
public interface TourProvider {

    List<Tour> findAll(Lang lang);

    Optional<Tour> findById(String id, Lang lang);
}
