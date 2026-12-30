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

    /** 404 if the tour does not exist (e.g. no longer on sale), so the frontend can say so. */
    @GetMapping("/{id}")
    ResponseEntity<Tour> byId(@PathVariable String id) {
        return ResponseEntity.of(tours.findById(id));
    }
}
