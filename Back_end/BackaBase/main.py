from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from pwdlib import PasswordHash
pwd_context = PasswordHash.recommended()

import Classes 
import schemas
from ComunicationBASE import engine, Base, get_db


# ¡Esta línea crea todas las tablas en SQL Server si no existen!
Classes.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Definimos los orígenes permitidos (tu puerto de React)
origins = [
    "https://localhost:5173",
    "https://192.168.153.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Autoriza a tu React
    allow_credentials=True,
    allow_methods=["*"],    # Permite POST, GET, etc.
    allow_headers=["*"],    # Permite todos los encabezados
)

@app.post("/alumnos/")
def crear_alumno(alumno: schemas.AlumnoCreate, db: Session = Depends(get_db)):
    """
    Este endpoint recibe un JSON del frontend, verifica que no existan duplicados
    y guarda al alumno en la base de datos.
    """
    
    # --- 1. VALIDACIONES DE DUPLICADOS ---
    # Revisamos si la matrícula ya existe
    alumno_existente = db.query(Classes.Alumno).filter(Classes.Alumno.matricula == alumno.matricula).first()
    if alumno_existente:
        raise HTTPException(status_code=400, detail="Esta matrícula ya está registrada en el sistema.")
        
    # Revisamos si el correo ya existe
    correo_existente = db.query(Classes.Alumno).filter(Classes.Alumno.email_Tec == alumno.email_Tec).first()
    if correo_existente:
        raise HTTPException(status_code=400, detail="Este correo ya está asociado a otro alumno.")

    # --- 2. GUARDADO EN BASE DE DATOS ---
    nuevo_alumno = Classes.Alumno(
        matricula=alumno.matricula,
        email_Tec=alumno.email_Tec,
        nombre=alumno.nombre,
        carrera=alumno.carrera,
        numero_telefonico=alumno.numero_telefonico
    )
    
    db.add(nuevo_alumno)
    db.commit()
    db.refresh(nuevo_alumno)
    
    return {"message": "Alumno registrado exitosamente", "alumno": nuevo_alumno}

@app.post("/login")
async def login(request: schemas.LoginRequest, db: Session = Depends(get_db)):
    
    # 1. Buscamos primero si el correo le pertenece a un Admin
    user = db.query(Classes.Admin).filter(Classes.Admin.email == request.email).first()
    
    # 2. Si no lo encontramos en Admin, lo buscamos en SocioFormador
    if not user:
        user = db.query(Classes.SocioFormador).filter(Classes.SocioFormador.email == request.email).first()
        
    # 3. Si después de buscar en ambas tablas sigue siendo None, el usuario no existe
    if not user:
        raise HTTPException(status_code=401, detail="Credenciales incorrectas.")
        
    # 4. Verificamos la contraseña (Python usará el hash correcto dependiendo de si 'user' es Admin o Socio)
    if not pwd_context.verify(request.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Credenciales incorrectas.")
        
    # 5. Armamos la respuesta. ¡Ambas tablas tienen 'nombre' y 'rol'!
    respuesta = {
        "message": "Login exitoso",
        "nombre": user.nombre,
        "rol": user.rol
    }
    
    # Si resultó ser un Socio Formador, agregamos su ID a la respuesta para React
    if hasattr(user, 'id_socio'):
        respuesta["id_socio"] = user.id_socio
        
    return respuesta



@app.get("/proyectos/")
def obtener_proyectos(db: Session = Depends(get_db)):
    # 1. Buscamos todos los proyectos en la base de datos
    proyectos_db = db.query(Classes.Proyecto).all()
    
    lista_proyectos = []
    
    for p in proyectos_db:
        # 2. Contamos cuántos alumnos se han inscrito a este proyecto en específico
        inscritos = db.query(Classes.Inscripcion).filter(Classes.Inscripcion.clave_proyecto == p.clave_proyecto).count()
        
        # 3. Empaquetamos los datos exactamente con los nombres que espera tu frontend de React
        lista_proyectos.append({
            "id": p.clave_proyecto,
            "title": p.nombre_proyecto,
            # Tu DB no tiene fechas exactas, así que mandaremos el periodo y la modalidad 
            # para que se vean bien en el diseño original de tu tarjeta
            "startDate": p.periodo, 
            "endDate": p.modalidad, 
            "capacity": p.cupo if p.cupo is not None else 0, # Por si algún cupo está vacío en DB
            "registered": inscritos
        })
        
    return lista_proyectos

# Ruta raíz para evitar el 404 al abrir el link del backend
@app.get("/")
def home():
    return {"status": "Servidor Funcionando"}