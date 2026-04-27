from fastapi import FastAPI, HTTPException
from BackaBase.ComunicationBASE import engine, Base 
from BackaBase.Clases import *
from Post import LoginRequest, LoginResponse 

#Si no existen las clases, se crean
Base.metadata.create_all(bind=engine)

app = FastAPI()

@app.post("/api/auth/login", response_model=LoginResponse) #se comunica con la dirección y se aclara cual sera la respuesta
def login_admin(credenciales: LoginRequest): #FastAPI toma el JSON que mandó el Front, se lo pasa a Pydantic
    email_recibido = credenciales.email
    password_recibida = credenciales.password
    
    # Lógica temporal 
    if email_recibido == "collab@event.com" and password_recibida == "secure123":
        return LoginResponse(
            success=True,
            role="collaborator"
        )
    else:
        raise HTTPException(status_code=401, detail="Credenciales incorrectas")