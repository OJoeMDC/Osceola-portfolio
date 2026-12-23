import { HashRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { fetchAuthSession } from "aws-amplify/auth";
import { deleteProject, addProject, editProject, reorderProjects, fetchProjects } from "./api/project-hooks";

//CSS import
import "./App.css";

//Components Imports
import Layout from "./Layout" ;
import Landing from './pages/Landing';
import Toast from './components/Toast';
import { ConsoleLogger } from "aws-amplify/utils";

export const API_URL = import.meta.env.VITE_API_URL;

function App() {
  console.log("App rendered");
  
const [projects, setProjects] = useState([]);
const originalList = useRef([]);
const [activeCard, setActiveCard] = useState(null);
const [editingProject, setEditingProject] = useState(null);

//Toast msg variables
  const [message, setMessage] = useState('test message');
  const [toastKey, setToastkey] = useState(false);

   //Set the message and a timer for a toast when an action happens
  //The key ensures that a new toast is spawned for every action
  const showMessage = (msg) => {

    setMessage(msg);
    setToastkey(key => !key);

    setTimeout(() => {
      setMessage('');
    }, 3000);
  };
  

//Refresh project List everytime it changes
function withRefresh(apiFunction, successMessage) {
  return async (...args) => {
    console.log("Action Started");

    await apiFunction(...args);
    console.log("API completed");

    await loadProjects();
    console.log("Projects Refreshed");

    showMessage(successMessage);
    console.log("Toast Message:", successMessage);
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

      {message && <Toast key={toastKey} message={message} />}
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={
              <Landing
                isAdmin={false}
                projects={projects}
                setProjects={setProjects}
                deleteProject={withRefresh(deleteProject, "Project Deleted")}
                addProject={withRefresh(addProject, "Project Added")}
                setEditingProject={setEditingProject}
                editingProject={editingProject}
                editProject={withRefresh(editProject, "Project Updated")}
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
                deleteProject={withRefresh(deleteProject, "Project Deleted")}
                addProject={withRefresh(addProject, "Project Added")}
                setEditingProject={setEditingProject} 
                editingProject={editingProject} 
                editProject={withRefresh(editProject, "Project Updated")}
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
