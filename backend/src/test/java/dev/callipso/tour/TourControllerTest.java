package dev.callipso.tour;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

import static org.assertj.core.api.Assertions.assertThat;

@WebMvcTest(TourController.class)
@Import({SampleTourProvider.class, LangConverter.class})
class TourControllerTest {

    @Autowired
    MockMvcTester mvc;

    @Test
    void listsAllTours() {
        assertThat(mvc.get().uri("/api/tours"))
                .hasStatusOk()
                .bodyJson()
                .extractingPath("$.length()").isEqualTo(8);
    }

    @Test
    void returnsTourById() {
        assertThat(mvc.get().uri("/api/tours/tr-belek-1"))
                .hasStatusOk()
                .bodyJson()
                .extractingPath("$.hotelName").isEqualTo("Laguna Pearl Resort");
    }

    @Test
    void datesAreIsoStrings() {
        assertThat(mvc.get().uri("/api/tours/tr-belek-1"))
                .bodyJson()
                .extractingPath("$.departureDate").isEqualTo("2027-05-14");
    }

    @Test
    void unknownTourIs404() {
        assertThat(mvc.get().uri("/api/tours/no-such-tour"))
                .hasStatus(404);
    }

    @Test
    void russianIsTheDefault() {
        assertThat(mvc.get().uri("/api/tours/ru-sochi-1"))
                .bodyJson()
                .extractingPath("$.hotelName").isEqualTo("Черноморский бриз");
    }

    @Test
    void returnsEnglishWhenAsked() {
        var json = assertThat(mvc.get().uri("/api/tours/ru-sochi-1?lang=en")).hasStatusOk().bodyJson();
        json.extractingPath("$.hotelName").isEqualTo("Black Sea Breeze");
        json.extractingPath("$.country").isEqualTo("Russia");
        json.extractingPath("$.countryCode").isEqualTo("RU");
        json.extractingPath("$.meal").isEqualTo("Breakfast");
    }

    @Test
    void languageParamIsCaseInsensitive() {
        assertThat(mvc.get().uri("/api/tours?lang=EN"))
                .bodyJson()
                .extractingPath("$[0].country").isEqualTo("Turkey");
    }

    @Test
    void unknownLanguageIs400() {
        assertThat(mvc.get().uri("/api/tours?lang=de")).hasStatus(400);
    }
}
