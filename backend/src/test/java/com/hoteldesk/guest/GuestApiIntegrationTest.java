package com.hoteldesk.guest;

import com.hoteldesk.booking.BookingRepository;
import com.hoteldesk.config.ApiExceptionHandler;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentMatchers;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(GuestController.class)
@AutoConfigureMockMvc(addFilters = false)
@Import(ApiExceptionHandler.class)
class GuestApiIntegrationTest {
    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private GuestRepository guestRepository;

    @MockBean
    private BookingRepository bookingRepository;

    @Test
    void createGuestReturnsCreatedGuest() throws Exception {
        var savedGuest = new Guest();
        savedGuest.setId(1);
        savedGuest.setFullName("Иванов Иван Иванович");
        savedGuest.setGender("М");
        savedGuest.setPassportSeries("1234");
        savedGuest.setPassportNumber("567890");
        savedGuest.setBirthDate(LocalDate.of(2000, 5, 12));
        savedGuest.setPhone("+79001234567");
        savedGuest.setEmail("ivanov@example.com");

        when(guestRepository.save(ArgumentMatchers.any(Guest.class))).thenReturn(savedGuest);

        mockMvc.perform(post("/api/guests")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "fullName": "Иванов Иван Иванович",
                      "gender": "М",
                      "passportSeries": "1234",
                      "passportNumber": "567890",
                      "birthDate": "2000-05-12",
                      "phone": "+79001234567",
                      "email": "ivanov@example.com"
                    }
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.fullName").value("Иванов Иван Иванович"))
            .andExpect(jsonPath("$.passportSeries").value("1234"))
            .andExpect(jsonPath("$.passportNumber").value("567890"));

        verify(guestRepository).save(ArgumentMatchers.any(Guest.class));
    }

    @Test
    void createGuestRejectsPassportWithLetters() throws Exception {
        mockMvc.perform(post("/api/guests")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "fullName": "Петров Петр Петрович",
                      "gender": "М",
                      "passportSeries": "ABCD",
                      "passportNumber": "12B456",
                      "birthDate": "1999-03-20",
                      "phone": "+79007654321",
                      "email": "petrov@example.com"
                    }
                    """))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.error").value("Validation error"));
    }
}
