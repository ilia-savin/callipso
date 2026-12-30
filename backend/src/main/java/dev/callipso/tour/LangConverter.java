package dev.callipso.tour;

import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

import java.util.Locale;

/** Lets controllers take {@code ?lang=en} (lower case, as in URLs). Unknown values give 400. */
@Component
class LangConverter implements Converter<String, Lang> {

    @Override
    public Lang convert(String source) {
        return Lang.valueOf(source.trim().toUpperCase(Locale.ROOT));
    }
}
