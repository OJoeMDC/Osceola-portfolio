//Dependencies
import { useState } from "react";

//CSS import
import "./ProjectsDrawer.css";

//icon imports
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ChevronDown, ChevronRight } from "lucide-react";



export default function ProjectsDrawer({ projects, editingProject, setEditingProject, isAdmin }) {
    const [drawerOpen, setDrawerOpen] = useState(false);

    return(
        <div className='projectsdrawer-container'>

            <div 
            className='projectsdrawer-header'
            onClick={(() => {setDrawerOpen(!drawerOpen)})}
            >
                <h2 className='projectsdrawer-title'>All Projects</h2>
                <div className='projectsdrawer-header-icon'>
                    {drawerOpen ? <ChevronDown /> : <ChevronRight />}
                </div>
            </div>

            <div className={`projectsdrawer-display ${drawerOpen ? "open" : "closed"}`}>
                {projects.length === 0 ? (
                    <p>No Projects Found</p>
                ) : (
                    projects.map((project, index) => (
                        <div 
                        className={`small-project-card ${isAdmin ? 'hoverable' : ''}`}
                        key={index}
                        onClick={() => { if (isAdmin) {setEditingProject(project)} } }>
                            <div className='small-card-title-container'>
                                <h3 className='small-card-title'>{project.title}</h3>
                            </div>

                            <div className='small-card-details'>
                                <div className='project-type-list'>
                                    {project.type.map(type => (
                                        <span key={type} className='small-project-type'>
                                            {type}
                                        </span>
                                    ))}
                                </div>
                                <span className='small-project-progress'>{Number(project.progress) >= 100 ? "Complete" : "In Progress"}</span>
                            </div>

                            <div className='small-card-footer'>
                                <div className="small-skill-list">
                                    {project.skills.map((item) => (
                                    <span key={item} className='small-skill'>{item}</span>
                                    ))}
                                </div>

                                <div className="small-project-links">

                                    <div>{project.liveDemo !== "" && 
                                    (
                                        <a href={project.liveDemo.startsWith('http') ? project.liveDemo : `https://${project.liveDemo}`} target="_blank" rel="noopener noreferrer"> {/* checks if it has HTTP and adds HTTPS if it doesn't*/}
                                        <ExternalLink className='small-icon' size={12}/>
                                        Live Demo
                                        </a>
                                    )}
                                    </div>

                                    <div>{project.github !== "" && 
                                    (
                                        <a href={project.github.startsWith('http') ? project.github : `https://${project.github}`} target="_blank" rel="noopener noreferrer"> {/* Also opens in new tab, and doesnt allow the new tab to access origin tab */}
                                        <FaGithub className='small-icon' size={12} />
                                        GitHub
                                        </a>
                                    )}
                                    </div>

                                </div>

                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}