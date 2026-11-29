CREATE TABLE appointment
(
    id           UUID         NOT NULL,
    scheduled_at TIMESTAMP(6) WITHOUT TIME ZONE NOT NULL,
    reason       VARCHAR(255) NOT NULL,
    status       VARCHAR(255) NOT NULL,
    tutor_id     UUID         NOT NULL,
    pet_id       UUID         NOT NULL,
    CONSTRAINT pk_appointment PRIMARY KEY (id)
);

CREATE TABLE pet
(
    id              UUID         NOT NULL,
    name            VARCHAR(100) NOT NULL,
    species         VARCHAR(255) NOT NULL,
    breed           VARCHAR(255),
    data_nascimento date         NOT NULL,
    tutor_id        UUID,
    CONSTRAINT pk_pet PRIMARY KEY (id)
);

CREATE TABLE tutor
(
    id      UUID         NOT NULL,
    name    VARCHAR(100) NOT NULL,
    phone   VARCHAR(20)  NOT NULL,
    email   VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    CONSTRAINT pk_tutor PRIMARY KEY (id)
);

ALTER TABLE appointment
    ADD CONSTRAINT FK_APPOINTMENT_ON_PET FOREIGN KEY (pet_id) REFERENCES pet (id);

ALTER TABLE appointment
    ADD CONSTRAINT FK_APPOINTMENT_ON_TUTOR FOREIGN KEY (tutor_id) REFERENCES tutor (id);

ALTER TABLE pet
    ADD CONSTRAINT FK_PET_ON_TUTOR FOREIGN KEY (tutor_id) REFERENCES tutor (id);