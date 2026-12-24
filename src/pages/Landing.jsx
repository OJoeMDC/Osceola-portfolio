//Dependencies
import { Authenticator, useAuthenticator } from '@aws-amplify/ui-react';
import "@aws-amplify/ui-react/styles.css";

//CSS Import
import "./Landing.css"

//Components Import
import CreateProject from "./CreateProject";
import Projects from '../components/Projects.jsx';
import Hero from '../components/Hero.jsx'
import Skills from '../components/Skills.jsx'
import Contact from "../components/Contact.jsx";
import ProjectsDrawer from "../components/ProjectsDrawer.jsx";

const categories = ["Front-End", "Back-End", "Full-Stack", "Cloud", "Dev-Ops", "Network Automation"];

export default function Landing({ isAdmin, projects, setProjects, deleteProject, addProject, setEditingProject, editingProject, editProject, activeCard, setActiveCard, reorderProjects, originalList }) {
  const{ authStatus, signOut } = useAuthenticator(
    context => [context.authStatus]
  );

  if (isAdmin && authStatus === "configuring") {
    return <p>Loading...</p>;
  }

  if (isAdmin && authStatus !== "authenticated") { 
    return (
      <div className="admin-login">
        <Authenticator hideSignUp />
      </div>
    ) 
  }

  const onDrop = async (position) => {
      originalList.current = [...projects];

      if (activeCard == null) return;

      const featuredProjects = projects.filter(project => project.featured);
      const nonFeaturedProjects = projects.filter(project => !project.featured);

      const projectToMove = featuredProjects[activeCard];

      const updatedProjects = featuredProjects.filter(
          (project, index) => index !== activeCard
      );

      if (activeCard < position) position--;

      updatedProjects.splice(position, 0, {
          ...projectToMove
      });

      // Add the non-featured projects back
      const finalProjects = [...updatedProjects, ...nonFeaturedProjects];

      try {
          setProjects(finalProjects);
          await reorderProjects(finalProjects);
      } catch (err) {
          setProjects(originalList.current);
          console.error("Failed to reorder projects:", err);
      }
  };

  return(
    <main id= 'top' className="portfolio-page">

      <Hero 
        categories={categories}
        projects={projects}
      />

      {/* Projects Section */}
      <Projects 
        CreateProject={CreateProject} 
        isAdmin={isAdmin}
        projects={projects}
        addProject={addProject}
        setProjects={setProjects}
        deleteProject={deleteProject}
        setEditingProject={setEditingProject}
        editingProject={editingProject}
        editProject={editProject}
        activeCard={activeCard}
        setActiveCard={setActiveCard}
        onDrop={onDrop}
      />

      
      <ProjectsDrawer 
      projects={projects}
      editingProject={editingProject}
      setEditingProject={setEditingProject}
      isAdmin={isAdmin}
       />


    {/* Skills Section */}
      <Skills />


      
      {/* Contact Section */}
      <Contact />


    </main>
  )
}