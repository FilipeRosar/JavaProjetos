CREATE TABLE tutor (
                       id      UUID         NOT NULL,
                       name    VARCHAR(100) NOT NULL,
                       phone   VARCHAR(20)  NOT NULL,
                       email   VARCHAR(255) NOT NULL,
                       address VARCHAR(255) NOT NULL,
                       CONSTRAINT pk_tutor PRIMARY KEY (id)
);

CREATE TABLE pet (
                     id              UUID         NOT NULL,
                     name            VARCHAR(100) NOT NULL,
                     species         VARCHAR(255) NOT NULL,
                     breed           VARCHAR(255),
                     data_nascimento DATE         NOT NULL,
                     tutor_id        UUID NOT NULL,
                     CONSTRAINT pk_pet PRIMARY KEY (id),
                     CONSTRAINT fk_pet_tutor FOREIGN KEY (tutor_id) REFERENCES tutor (id)
);

CREATE TABLE appointment (
                             id           UUID         NOT NULL,
                             scheduled_at TIMESTAMP    NOT NULL,
                             reason       VARCHAR(255) NOT NULL,
                             status       VARCHAR(255) NOT NULL,
                             tutor_id     UUID         NOT NULL,
                             pet_id       UUID         NOT NULL,
                             CONSTRAINT pk_appointment PRIMARY KEY (id),
                             CONSTRAINT fk_appointment_tutor FOREIGN KEY (tutor_id) REFERENCES tutor (id),
                             CONSTRAINT fk_appointment_pet FOREIGN KEY (pet_id) REFERENCES pet (id),
                             CONSTRAINT ck_appointment_status
                                CHECK ( status IN ('AGENDADA', 'REALIZADA', 'CANCELADA') )
);

CREATE TABLE users (
                       id   UUID         NOT NULL,
                       name VARCHAR(100) NOT NULL,
                       cpf  VARCHAR(255) NOT NULL,
                       email VARCHAR(100) NOT NULL,
                       password_hash VARCHAR(255) NOT NULL ,
                       CONSTRAINT pk_users PRIMARY KEY (id),
                       CONSTRAINT uk_users_cpf UNIQUE (cpf)
);

CREATE INDEX idx_pet_tutor_id ON pet (tutor_id);
CREATE INDEX idx_appointment_tutor_id ON appointment (tutor_id);
CREATE INDEX idx_appointment_pet_id ON appointment (pet_id);
CREATE INDEX idx_appointment_scheduled_at ON appointment (scheduled_at);
