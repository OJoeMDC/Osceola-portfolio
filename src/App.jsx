import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";
import Layout from "./Layout" ;
import Landing from './pages/Landing';
import { fetchAuthSession } from "aws-amplify/auth";

function App() {
const [projects, setProjects] = useState([]);
const [editingProject, setEditingProject] = useState(null);

  ///////////////
  /* API Stuff */
  ///////////////
  const API = "https://26kaqiv1q8.execute-api.us-east-1.amazonaws.com/prod";


  //Get API Token
  async function getToken() {
    const session = await fetchAuthSession();
    return session.tokens?.accessToken?.toString();
}
  
  // GET Projects
  async function fetchProjects() {
    const res = await fetch(`${API}/projects`);
    const data = await res.json();
    setProjects(data);
  }
  
  // DELETE
  async function deleteProject(projectID) {
    const token = await getToken();

    await fetch(`${API}/projects/${projectID}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });
  
    fetchProjects(); // Refresh project list after deleting project
  }

    // Add Projects
  async function addProject(project) {
    const token = await getToken();

    await fetch(`${API}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(project),
    });
    
    fetchProjects();
  }

    //EDIT
    async function editProject(projectID, updatedProject) {
      const token = await getToken();

      await fetch(`${API}/projects/${projectID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updatedProject),
      });
      
      setEditingProject(null);
      fetchProjects();
    }
  

useEffect(() => {fetchProjects()}, []); // Fetch projects on initial load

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
                deleteProject={deleteProject}
                addProject={addProject}
                setEditingProject={setEditingProject}
                editingProject={editingProject}
                editProject={editProject}
              />
            }
          />
          <Route path="/admin" element={<Landing isAdmin={true} projects={projects} setProjects={setProjects} deleteProject={deleteProject} addProject={addProject} setEditingProject={setEditingProject} editingProject={editingProject} editProject={editProject} />} />
        </Route>
        
      </Routes>
    </HashRouter>
      
  );
}

export default App;
