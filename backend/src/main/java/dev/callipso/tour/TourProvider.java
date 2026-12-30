package dev.callipso.tour;

import java.util.List;
import java.util.Optional;

/**
 * Источник туров. Остальной код зависит только от этого интерфейса,
 * поэтому тестовые данные можно заменить на Tourvisor или базу данных,
 * не трогая контроллеры и фронтенд.
 */
public interface TourProvider {

    List<Tour> findAll();

    Optional<Tour> findById(String id);
}
