package com.hoteldesk.guest;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "Профиль_гостя")
public class Guest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Код_гостя")
    private Integer id;

    @Column(name = "ФИО_гостя", nullable = false, length = 100)
    @NotBlank(message = "ФИО гостя обязательно")
    @Size(max = 100, message = "ФИО гостя должно быть не длиннее 100 символов")
    private String fullName;

    @Column(name = "Пол_гостя", length = 1)
    @Pattern(regexp = "М|Ж", message = "Пол должен быть М или Ж")
    private String gender;

    @Column(name = "Серия_паспорта", nullable = false, length = 4)
    @NotBlank(message = "Серия паспорта обязательна")
    @Pattern(regexp = "\\d{4}", message = "Серия паспорта должна состоять ровно из 4 цифр")
    private String passportSeries;

    @Column(name = "Номер_паспорта", nullable = false, length = 6)
    @NotBlank(message = "Номер паспорта обязателен")
    @Pattern(regexp = "\\d{6}", message = "Номер паспорта должен состоять ровно из 6 цифр")
    private String passportNumber;

    @Column(name = "Дата_рождения")
    private LocalDate birthDate;

    @Column(name = "Телефон", length = 20)
    @Pattern(regexp = "^$|\\+?\\d{10,15}", message = "Телефон должен содержать только цифры и может начинаться с +")
    private String phone;

    @Column(name = "Электронная_почта", length = 100)
    @Email(message = "Электронная почта указана неверно")
    @Size(max = 100, message = "Электронная почта должна быть не длиннее 100 символов")
    private String email;

    @Column(name = "Дата_создания", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void beforeCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getPassportSeries() {
        return passportSeries;
    }

    public void setPassportSeries(String passportSeries) {
        this.passportSeries = passportSeries;
    }

    public String getPassportNumber() {
        return passportNumber;
    }

    public void setPassportNumber(String passportNumber) {
        this.passportNumber = passportNumber;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
