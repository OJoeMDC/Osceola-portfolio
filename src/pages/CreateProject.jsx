//Library Imports
import { useState, useEffect } from "react";
import { useAuthenticator } from "@aws-amplify/ui-react";
import Select from "react-select";

//CSS Import
import "./CreateProject.css";

export default function CreateProject({ addProject, editProject, editingProject, setEditingProject, isAdmin }) {
  const [showForm, setShowForm] = useState(false);
  const { authStatus, signOut } = useAuthenticator(
    context => [context.authStatus]
);


// Add/remove class to body to prevent background scroll when modal is open
  useEffect(() => {
  if (showForm) {
    document.body.classList.add("modal-open");
  } else {
    document.body.classList.remove("modal-open");
  }

  // Cleanup function to ensure class is removed if component unmounts while modal is open
  return () => {
    document.body.classList.remove("modal-open");
  };
}, [showForm]);



////////////////
/* Form Stuff */
////////////////

// Form fields
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    progress: "",
    skills: [],
    type: [],
    liveDemo: "",
    github: "",
    featured: false,
  });

  useEffect(() => {
  if (editingProject) {
    setFormData({
    title: editingProject.title || "",
    description: editingProject.description ||  "",
    progress: editingProject.progress || "",
    skills: editingProject.skills || [],
    type: Array.isArray(editingProject.type)
      ? editingProject.type
      : editingProject.type ? [editingProject.type] : [],
    liveDemo: editingProject.liveDemo || "",
    github: editingProject.github || "",
    featured: editingProject.featured ?? false,
    });

    console.log("Editing project:", editingProject);
    console.log("Loaded skills:", editingProject.skills);
    setShowForm(true);
  }
}, [editingProject]);

  // Handle input changes
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    const projectData = {
      title: formData.title,
      description: formData.description,
      progress: formData.progress,
      skills: formData.skills,
      type: formData.type,
      liveDemo: formData.liveDemo,
      github: formData.github,
      featured: formData.featured,
    };


    if (editingProject) {
        editProject(editingProject.id, projectData);
      } else {
      addProject(projectData);
    }

    setFormData({
      title: "",
      description: "",
      progress: "",
      skills: [],
      type: [],
      liveDemo: "",
      github: "",
      featured: false,
    });

    setShowForm(false);
    if (editingProject) {
      setEditingProject(null);
    }
  }

  const categories = [
    "Cloud",
    "Dev-Ops",
    "Front-End",
    "Back-End",
    "Full-Stack",
    "Network Automation"
  ];

  const categoryOptions = categories.map(category => ({
    value: category,
    label: category
}));


// List of skills for checkbox options
  const skillsList = [
  "React",
  "JavaScript",
  "CSS",
  "AWS",
  "DynamoDB",
  "Lambda",
  "API Gateway",
  "VITE",
  "Node.js",
  "Next.js",
  "Nest.js",
  "SQL",
  "Python",
  "Linux",
  "REST API",
  "Ansible",
  "Terraform",
  "EC2",
  "CloudWatch",
  "CI/CD",
  "Git",
  "Docker",
  "SQLite",
  "JWT",
  "VPC",
  "TypeScript",
  "Rust"
];
const skillOptions = skillsList.map(skill => ({
  value: skill,
  label: skill
}));



///////////////
/* Rendering */
///////////////

// Render the button and modal form
console.log("Skill options:", skillOptions);
console.log("Selected skills:", formData.skills);
  return (
    <>
    <div className='admin-buttons'>
      <button onClick={() => setShowForm(true)}>
        Create New Project
      </button>

      {/* Logout Button */}
      {isAdmin && (
        <button onClick={signOut}>
            Logout
        </button>
      )}
    </div>

    {showForm && (
      <div className="modal-overlay" onClick={() => setShowForm(false)}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="formTitle">
            <h2>
              {editingProject ? `Editing Project: ${editingProject.title}` : "Create New Project"}
            </h2>
            <button onClick={() => {setShowForm(false); setEditingProject(false);} }>X</button>
          </div>
          
          {/*Form fields for project creation*/}
          <form onSubmit={handleSubmit}>
            <input
            name="title"
            placeholder="Project Title"
            value={formData.title}
            onChange={handleChange}
            />

            {/* Textarea for project description */}
            <textarea
              name="description"
              placeholder="Project Description"
              value={formData.description}
              onChange={handleChange}
            />

              <input
                name="progress"
                type="number"
                min="0"
                max="100"
                placeholder="Progress %"
                value={formData.progress}
                onChange={handleChange}
              />


              <p>Select Skills:</p>
              <div className="skills-container">

                {/* Project Skill Selector */}
                <Select
                classNamePrefix='skill-select'
                isMulti
                options={skillOptions}
                value={skillOptions.filter(option =>
                  formData.skills.includes(option.value)
                )}
                onChange={selected => setFormData(prev => ({
                  ...prev,
                  skills: selected.map(option => option.value)
                }))}
                closeMenuOnSelect={false}
                placeholder="Select Skills..."
                />
              </div>

              {/* Project Scope Type Selector */}
              <Select
              classNamePrefix='skill-select'
                isMulti
                name="type"
                options={categoryOptions}
                value={categoryOptions.filter(option => 
                  formData.type.includes(option.value)
                )}
                onChange={selected => setFormData(prev => ({
                  ...prev,
                  type: selected.map(option => option.value)
                }))}
                closeMenuOnSelect={false}
                placeholder="Select Categories..."
            />

            <input
              name="liveDemo"
              placeholder="Live Demo URL"
              value={formData.liveDemo}
              onChange={handleChange}
            />

            <input
              name="github"
              placeholder="GitHub Repository URL"
              value={formData.github}
              onChange={handleChange}
            />

            <label className="featured-checkbox">
              <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={e => setFormData(prev => ({
                      ...prev,
                      featured: e.target.checked
                  }))}
              />
              Featured Project
            </label>

            <button 
            type="submit" 
            onClick={(() => {console.log("Project Create Clicked")})}
            >
              {editingProject ? "Submit" : "Create Project"}
            </button>
          </form>
        </div>
      </div>
    )}
    </>
  );
}