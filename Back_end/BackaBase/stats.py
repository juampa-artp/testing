from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from BackaBase import Classes
from BackaBase.ComunicationBASE import get_db

router = APIRouter()

@router.get("/proyectos/{proyecto_id}/estadisticas")
def obtener_estadisticas_proyecto(proyecto_id: int, db: Session = Depends(get_db)):
    #Buscamos el proyecto
    proyecto = db.query(Classes.Proyecto).filter(Classes.Proyecto.clave_proyecto == proyecto_id).first()
    
    if not proyecto:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")

    #Contamos inscritos
    inscritos = db.query(Classes.Inscripcion).filter(Classes.Inscripcion.clave_proyecto == proyecto_id).count()
    
    # Calculamos datos para el dashboard
    cupo_total = proyecto.cupo if proyecto.cupo and proyecto.cupo > 0 else 1
    porcentaje = (inscritos / cupo_total) * 100

    return {
        "proyecto": proyecto.nombre_proyecto,
        "estadistica_numerica": {
            "inscritos": inscritos,
            "cupo_total": cupo_total,
            "formato_texto": f"{inscritos}/{cupo_total}"
        },
        "estadistica_grafica": {
            "porcentaje": round(porcentaje, 2),
            "faltantes": max(0, cupo_total - inscritos)
        }
    }

@router.get("/general/resumen")
def resumen_general(db: Session = Depends(get_db)):
    """Extra: Un resumen rápido para un dashboard global"""
    total_proyectos = db.query(Classes.Proyecto).count()
    total_alumnos = db.query(Classes.Alumno).count()
    return {
        "total_proyectos": total_proyectos,
        "total_alumnos": total_alumnos
    }