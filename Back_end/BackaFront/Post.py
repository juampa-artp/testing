from pydantic import BaseModel
from typing import Optional

#Pide que exactamente esto sea lo que entra a la Base de datos
class LoginRequest(BaseModel):
    email: str        
    password: str     

class LoginResponse(BaseModel):
    success: bool     
    role: str         
    token: Optional[str] = "un_token_de_prueba"