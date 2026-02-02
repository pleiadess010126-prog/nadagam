from fastapi import FastAPI, HTTPException, Depends
from typing import List
from sqlmodel import Session, select
from app.db import create_db_and_tables, get_session
from app.models.project import Project, ProjectCreate
from app.agents.producer import ProducerAgent
from app.agents.screenwriter import ScreenwriterAgent
from app.agents.director import DirectorAgent
from app.agents.vfx import VFXAgent
from app.agents.composer import ComposerAgent

app = FastAPI(
    title="Nadagam AI Movie Studio",
    description="Hollywood-grade AI Movie Studio SaaS Platform API",
    version="1.0.0"
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.get("/")
def read_root():
    return {"status": "online", "system": "Nadagam AI Studio"}

@app.post("/api/projects/", response_model=Project)
async def create_project(project: ProjectCreate, session: Session = Depends(get_session)):
    # 1. Orchestrate Agents (Producer Checks)
    producer = ProducerAgent()
    # In a real app, this would be async and complex
    
    # 2. Save to DB
    db_project = Project.from_orm(project)
    session.add(db_project)
    session.commit()
    session.refresh(db_project)
    return db_project

@app.get("/api/projects/", response_model=List[Project])
def read_projects(offset: int = 0, limit: int = 100, session: Session = Depends(get_session)):
    projects = session.exec(select(Project).offset(offset).limit(limit)).all()
    return projects

@app.post("/api/projects/{project_id}/script")
async def generate_project_script(project_id: int, session: Session = Depends(get_session)):
    project = session.get(Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    screenwriter = ScreenwriterAgent()
    result = await screenwriter.run_task({
        "action": "generate_script",
        "prompt": f"A {project.genre} movie about {project.title} for {project.target_audience}."
    })
    
    if result.success:
        project.status = "scripting"
        session.add(project)
        session.commit()
        return result.data
    
    raise HTTPException(status_code=500, detail=result.message)

