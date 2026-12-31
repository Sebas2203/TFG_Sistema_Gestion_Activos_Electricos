SELECT * FROM USERS;
TRUNCATE TABLE USERS;


CREATE TABLE USERS (
    US_ID               INT GENERATED ALWAYS AS IDENTITY NOT NULL,
    US_FIRST_NAME       VARCHAR(40) NOT NULL,
    US_SECOND_NAME      VARCHAR(40),
    US_LASTNAME         VARCHAR(40) NOT NULL,
    US_SECOND_LASTNAME  VARCHAR(40) NOT NULL,
    US_DNI              VARCHAR(20) NOT NULL,
    US_EMAIL            VARCHAR(255) NOT NULL,
    US_PASSWORD         TEXT NOT NULL,
    US_CREATED_AT       TIMESTAMPTZ DEFAULT NOW(),

    -- Llaves y Unicidad
    CONSTRAINT PK_US_ID PRIMARY KEY (US_ID),
    CONSTRAINT UI_US_DNI UNIQUE (US_DNI),
    CONSTRAINT UI_US_EMAIL UNIQUE (US_EMAIL),

    -- Validaciones básicas
    CONSTRAINT CK_US_FIRST_NAME CHECK (LENGTH(US_FIRST_NAME) >= 3),
    CONSTRAINT CK_US_LASTNAME CHECK (LENGTH(US_LASTNAME) >= 2),
    CONSTRAINT CK_US_SECOND_LASTNAME CHECK (LENGTH(US_SECOND_LASTNAME) >= 2),
    CONSTRAINT CK_US_DNI CHECK (LENGTH(US_DNI) >= 9)
);

CREATE OR REPLACE FUNCTION sp_create_user(
    p_first_name       VARCHAR(40),
    p_second_name      VARCHAR(40),
    p_lastname         VARCHAR(40),
    p_second_lastname  VARCHAR(40),
    p_dni              VARCHAR(20),
    p_email            VARCHAR(255),
    p_password_hash    TEXT
)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
    v_user JSON;  -- Aquí guardaremos el usuario creado en formato JSON
BEGIN
    INSERT INTO USERS (
        US_FIRST_NAME,
        US_SECOND_NAME,
        US_LASTNAME,
        US_SECOND_LASTNAME,
        US_DNI,
        US_EMAIL,
        US_PASSWORD
    )
    VALUES (
        p_first_name,
        p_second_name,          -- Puede ser NULL (el campo es opcional)
        p_lastname,
        p_second_lastname,
        p_dni,
        LOWER(TRIM(p_email)),   -- Guardamos el correo sin espacios y en minúsculas
        p_password_hash         -- Ya viene encriptada desde el controlador
    )
    -- RETURNING nos devuelve la fila insertada; json_build_object la pasa a JSON
    RETURNING json_build_object(
        'id',             US_ID,
        'firstName',      US_FIRST_NAME,
        'secondName',     US_SECOND_NAME,
        'lastname',       US_LASTNAME,
        'secondLastname', US_SECOND_LASTNAME,
        'dni',            US_DNI,
        'email',          US_EMAIL,
        'createdAt',      US_CREATED_AT
    ) INTO v_user;

    -- Devolvemos el usuario como JSON
    RETURN v_user;
END;
$$;