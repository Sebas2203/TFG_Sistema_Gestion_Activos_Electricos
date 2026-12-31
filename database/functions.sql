-- Función para registrar un usuario nuevo en la tabla USERS.
-- Devuelve los datos del usuario creado como JSON (sin la contraseña).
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
