from pydantic import BaseModel

class LoginRequest(BaseModel):
    email: str
    password: str

class AlumnoCreate(BaseModel):
    matricula: str
    email_Tec: str
    nombre: str
    carrera: str
    numero_telefonico: str

class RegistroSocio(BaseModel):
    email: str
    nombre: str
    numero_telefonico: str
    password: str # El frontend manda la contraseña en texto plano