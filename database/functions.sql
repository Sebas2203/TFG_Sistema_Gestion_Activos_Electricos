-- Función para registrar un usuario nuevo en la tabla USERS.
-- En PostgreSQL se usa CREATE FUNCTION (una función puede devolver un valor,
-- por eso nos sirve para obtener el US_ID recién creado).
CREATE OR REPLACE FUNCTION create_user(
    p_first_name       VARCHAR(40),
    p_second_name      VARCHAR(40),
    p_lastname         VARCHAR(40),
    p_second_lastname  VARCHAR(40),
    p_dni              VARCHAR(20),
    p_email            VARCHAR(255),
    p_password_hash    TEXT
)
RETURNS INTEGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_user_id INTEGER;  -- Aquí guardaremos el ID generado por la base de datos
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
    -- RETURNING US_ID nos devuelve el ID que generó la columna IDENTITY
    RETURNING US_ID INTO v_user_id;

    -- Devolvemos el ID para que el controlador pueda usarlo en el token
    RETURN v_user_id;
END;
$$;
