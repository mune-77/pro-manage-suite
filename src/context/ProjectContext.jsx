import { createContext, useState, useEffect } from "react";
import { FaListAlt, FaClock, FaCheckCircle } from "react-icons/fa";
export const ProjectContext = createContext();

// custom hook
const useLocalStorage = (key, defaultValue) => {
  const [state, setState] = useState(() => {
    try {
      const savedData = localStorage.getItem(key);
      return savedData ? JSON.parse(savedData) : defaultValue;
    } catch (error) {
      console.log("خطأ في قراءة البيانات", error);
      return defaultValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.log("خطأ في قراءة البيانات", error);
    }
  }, [key, state]);
  return [state, setState];
};

const priority = {
  MEDIUM: { id: "MEDIUM", name: "عادي", color: "#f5d20f" },
  LOW: { id: "LOW", name: "منخفض", color: "#0d8020" },
  HIGH: { id: "HIGH", name: "عالي", color: "#a70f17" },
};

const status = {
  totalProject: { name: "إجمالي المهام", color: "#1976d2", icon: FaListAlt },
  inProgress: { name: "مهام قيد التنفيذ", color: "#ed6c02", icon: FaClock },
  completed: { name: "مهام مكتملة", color: "#2e7d32", icon: FaCheckCircle },
};

export const ProjectContextProvider = ({ children }) => {
  // states
  const [teamMember, setTeamMember] = useLocalStorage("teamMember", [
    "Muhammed",
    "Ahmed",
    "Ali",
  ]);
  const [comments, setComments] = useLocalStorage("comments", []);

  // arrays
  const [projects, setProjects] = useLocalStorage("projects", [
    {
      id: 1,
      title: "مشروع تطوير الموقع",
      status: "completed",
      priority: "HIGH",
      comments: [],
      attachments: [],
      assignedMember: ['Ahmed', 'Rama', 'Mune'],
      description: "تطويرموقع إلكتروني حديث باستخدام React",
      color: "#1976d2",
    },
    {
      id: 2,
      title: "مشروع تطوير الجوال",
      status: "completed",
      priority: "MEDIUM",
      comments: [],
      attachments: [],
      assignedMember: ['Ali', 'Kamal'],
      description: "تطوير تطبيق جوال للمبيعات",
      color: "#2e7d32",
    },
  ]);
  const [tasks, setTasks] = useLocalStorage("tasks", [
    {
      id: 1,
      title: "تصمصم الواجهة الأمامية",
      priority: "HIGH",
      in: "in 7 days",
      projectId: 1,
    },
    {
      id: 2,
      title: "تصميم شاشات التطبيق",
      priority: "HIGH",
      in: "in 10 days",
      projectId: 2,
    },
  ]);

  const colorProject = [
    "#1976d2",
    "#ed6c02",
    "#2e7d32",
    "#9827b0",
    "#d32f2f",
    "#0288d1",
  ];

  const totalProjects = projects.length;
  const inProgress = projects.filter((p) => p.status === "inProgress").length;
  const completed = projects.filter((p) => p.status === "completed").length;

  // add functions
  const addProject = (newProject) => {
    setProjects((prev) => [
      ...prev,
      {
        ...newProject,
        id: Date.now(),
        status: "inProgress",
        color: newProject.color,
        description: newProject.description,
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };

  const addTask = (newTask) => {
    setTasks((prev) => [...prev, { ...newTask, id: Date.now() }]);
  };
  const addTeamMember = (newTeamMember) => {
    setTeamMember((prev) => [...prev, newTeamMember]);
  };

  const addComments = (newComments, author) => {
    setComments((prev) => [
      ...prev,
      {
        ...newComments,
        id: Date.now(),
        text: "",
        author: author,
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };
  // Delete functions

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const deleteTeamMember = (member) => {
    setTeamMember((prev) => prev.filter((tm) => tm !== member));
  };
  const deleteComments = (id) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  const updateProjectStatus = (projectId, newStatus) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId ? { ...project, status: newStatus } : project,
      ),
    );
  };

  const updateProjectPriority = (projectId, newPriority) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, priority: newPriority }
          : project,
      ),
    );
  };
  const updateTaskPriority = (taskId, newPriority) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, priority: newPriority } : task,
      ),
    );
  };
  return (
    <ProjectContext.Provider
      value={{
        priority,
        status,
        addProject,
        addTask,
        addTeamMember,
        deleteProject,
        deleteTask,
        deleteTeamMember,
        deleteComments,
        addComments,
        updateProjectPriority,
        updateProjectStatus,
        updateTaskPriority,
        completed,
        inProgress,
        totalProjects,
        colorProject,
        projects,
        setProjects,
        comments,
        setComments,
        tasks,
        setTasks,
        teamMember,
        setTeamMember,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};
 