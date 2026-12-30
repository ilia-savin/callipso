package dev.callipso.tour;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/tours")
class TourController {

    private final TourProvider tours;

    TourController(TourProvider tours) {
        this.tours = tours;
    }

    @GetMapping
    List<Tour> list() {
        return tours.findAll();
    }

    /** 404, если тура нет (например, снят с продажи) — фронтенд покажет это в подборке. */
    @GetMapping("/{id}")
    ResponseEntity<Tour> byId(@PathVariable String id) {
        return ResponseEntity.of(tours.findById(id));
    }
}
