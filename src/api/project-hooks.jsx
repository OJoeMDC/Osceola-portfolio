import { fetchAuthSession } from "aws-amplify/auth";

const API_URL = import.meta.env.VITE_API_URL;


  //Get Tokens
export async function getToken() {
    const session = await fetchAuthSession();
    return session.tokens?.accessToken?.toString();
}
  
  // GET Projects
export async function fetchProjects() {
    try {
      const res = await fetch(`${API_URL}/projects`);
      console.log("Fetching from:", `${API_URL}/projects`);

      if (!res.ok) {
        console.log("Could not retrieve projects", res.status);
        return;
      }

      const data = await res.json();
      data.sort((a,b) => a.projectOrder - b.projectOrder);
      return data;


      console.log("Recevied data:", data);


  } catch (err) {
    console.error("Fetch Failed:", err);
  }
  }
  
  // DELETE Project
export async function deleteProject(projectID) {
    const token = await getToken();

    await fetch(`${API_URL}/projects/${projectID}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });
  
    fetchProjects(); // Refresh project list after deleting project
  }

    // Add Projects
export async function addProject(project) {
    const token = await getToken();

    await fetch(`${API_URL}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(project),
    });
    
    fetchProjects();
  }

    //EDIT Project
export async function editProject(projectID, updatedProject) {
      const token = await getToken();

      const res = await fetch(`${API_URL}/projects/${projectID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updatedProject),
      });

      if (!res.ok) {
        throw new Error("Failed to update project");
      }
    }

    //REORDER PROJECTS
export async function reorderProjects(updatedProjects) {
      const token = await getToken();
      
      const updatedOrder = updatedProjects.map((project, index) => ({
        id: project.id,
        order: index
      }));
      console.log(updatedOrder);
      await fetch(`${API_URL}/projects/reorder`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updatedOrder),
      });

      fetchProjects();
    }