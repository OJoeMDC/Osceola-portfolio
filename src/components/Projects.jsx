//CSS Import
import './Projects.css';

//Component Imports
import ProjectCard from './ProjectCard.jsx';
import DropArea from './DropArea.jsx'
import ProjectsDrawer from './ProjectsDrawer.jsx';

export default function Projects({ CreateProject, isAdmin, projects, addProject, setProjects, deleteProject, setEditingProject, editingProject, editProject, setActiveCard, onDrop }) {
const featuredProjects = projects.filter(project => project.featured === true);

    return (
        <div className='project-board-container'>
                {isAdmin && <CreateProject 
                addProject={addProject} 
                editingProject={editingProject} 
                editProject={editProject} 
                setEditingProject={setEditingProject} 
                isAdmin={isAdmin}
                />}

            <section className="section-container projects" id="projects">
                <div className="section-heading">
                    <div>
                        <h2>Work Board</h2>
                        <p className="eyebrow">Projects</p>
                    </div>
                </div>

                <div className="project-grid">
                    {projects.length === 0 ? (
                        <p>No Projects Found</p>
                    ) : ( 
                        featuredProjects.map((project, index) => (
                        <div>
                            <DropArea onDrop={() => onDrop(index)} />
                            <ProjectCard
                                index={index}
                                project={project}
                                isAdmin={isAdmin}
                                setActiveCard={setActiveCard}
                                setEditingProject={setEditingProject}
                                deleteProject={deleteProject}
                            />
                            <DropArea onDrop={() => onDrop(index + 1)} />
                        </div>
                        ))
                    )}

                </div>
            </section>
        </div>
    )
}