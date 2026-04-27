import bcrypt

def hashear_password(password_plana: str) -> str:
    """
    Recibe la contraseña, genera una sal única y devuelve el hash seguro para guardar en la base de datos.
    """
    #Convertir la contraseña a bytes
    password_bytes = password_plana.encode('utf-8')
    
    #Generar la sal (el estándar actual es 12 rondas (recomendación gemini))
    sal = bcrypt.gensalt(rounds=12)
    
    #Hashear la contraseña con la sal
    hash_bytes = bcrypt.hashpw(password_bytes, sal)
    
    #Convertir el hash resultante de vuelta a string para guardarlo
    return hash_bytes.decode('utf-8')

#Funcion para cuando el usuario hace Login
def verificar_password(password_plana: str, hash_guardado_en_bd: str) -> bool:
    #Convertir ambos valores a bytes para que bcrypt pueda compararlos
    password_bytes = password_plana.encode('utf-8')
    hash_bytes = hash_guardado_en_bd.encode('utf-8')
    
    # bcrypt extrae la sal del hash_bytes y hace la comprobacion
    coincide = bcrypt.checkpw(password_bytes, hash_bytes)
    
    return coincide