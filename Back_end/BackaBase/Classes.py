from sqlalchemy import Column, String, DateTime, Integer, ForeignKey
from sqlalchemy.sql import func
from ComunicationBASE import Base  

class Alumno(Base):    
    __tablename__ = "alumnos"

    # En SQL Server, las Primary Key y los Indices DEBEN tener un tamaño definido
    matricula = Column(String(50), primary_key=True, index=True)
    email_Tec = Column(String(255), unique=True, index=True)
    nombre = Column(String(100))
    carrera = Column(String(100))
    numero_telefonico = Column(String(20), unique=True, index=True)

class Admin(Base):  
    __tablename__ = "admins"

    id_admin = Column(Integer, primary_key=True, autoincrement=True)
    email = Column(String(255), unique=True, index=True)
    nombre = Column(String(100))
    numero_telefonico = Column(String(20), unique=True, index=True)
    password_hash = Column(String(255))
    rol = Column(String(50))

class SocioFormador(Base):  
    __tablename__ = "socios_formadores"   
    
    id_socio = Column(Integer, primary_key=True, autoincrement=True)
    email = Column(String(255), unique=True, index=True)
    nombre = Column(String(100))
    numero_telefonico = Column(String(20), unique=True, index=True)
    password_hash = Column(String(255))
    rol = Column(String(50))

class Proyecto(Base):
    __tablename__ = "proyectos"  
    
    clave_proyecto = Column(String(50), primary_key=True, index=True)
    id_socio = Column(Integer, ForeignKey("socios_formadores.id_socio"))
    nombre_proyecto = Column(String(255))
    horas_acreditables = Column(Integer)
    cupo = Column(Integer)
    modalidad = Column(String(50))
    periodo = Column(String(50))
    descripcion = Column(String(1000)) # Un poco más de espacio para la descripción
    ubicacion = Column(String(255))
    carreras_solicitadas = Column(String(500))
    estado = Column(String(50), default="Pendiente") 

class Inscripcion(Base):
    __tablename__ = "inscripciones"

    id_inscripcion = Column(Integer, primary_key=True, autoincrement=True)    
    # El tamaño aquí debe coincidir con el de Alumno.matricula
    matricula = Column(String(50), ForeignKey("alumnos.matricula"))
    # El tamaño aquí debe coincidir con el de Proyecto.clave_proyecto
    clave_proyecto = Column(String(50), ForeignKey("proyectos.clave_proyecto"))
    fecha_de_inscripcion = Column(DateTime, default=func.now())