import { HashRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "./App.css";
import Layout from "./Layout" ;
import Landing from './pages/Landing';
import { fetchAuthSession } from "aws-amplify/auth";
import { deleteProject, addProject, editProject, reorderProjects, fetchProjects } from "./api/project-hooks";

export const API_URL = import.meta.env.VITE_API_URL;

function App() {
  console.log("App rendered");
  
const [projects, setProjects] = useState([]);
const originalList = useRef([]);
const [activeCard, setActiveCard] = useState(null);
const [editingProject, setEditingProject] = useState(null);
  
function withRefresh(apiFunction) {
  return async (...args) => {
    await apiFunction(...args);
    await loadProjects();
  }
}

async function loadProjects() {
    const data = await fetchProjects();
    setProjects(data);
}

useEffect(() => {
  console.log("Fetch is running");
   loadProjects();
  }, []); // Fetch projects on initial load

  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={
              <Landing
                isAdmin={false}
                projects={projects}
                setProjects={setProjects}
                deleteProject={withRefresh(deleteProject)}
                addProject={withRefresh(addProject)}
                setEditingProject={setEditingProject}
                editingProject={editingProject}
                editProject={withRefresh(editProject)}
                activeCard={activeCard}
                setActiveCard={setActiveCard}
                originalList={originalList}
              />
            }
          />
          <Route path="/admin" element={
              <Landing 
                isAdmin={true}
                projects={projects} 
                setProjects={setProjects} 
                deleteProject={withRefresh(deleteProject)}
                addProject={withRefresh(addProject)}
                setEditingProject={setEditingProject} 
                editingProject={editingProject} 
                editProject={withRefresh(editProject)}
                reorderProjects={reorderProjects}
                activeCard={activeCard}
                setActiveCard={setActiveCard}
                originalList={originalList}
              />
            } 
            />
        </Route>
        
      </Routes>
    </HashRouter>
      
  );
}

export default App;
