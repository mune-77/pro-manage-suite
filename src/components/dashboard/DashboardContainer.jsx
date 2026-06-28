import { useContext } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import DashboardSummary from "./DashboardSummary";
const DashboardContainer = () => {
  const {
    tasks,
    projects,
    teamMember,
    status,
    priority,
    completed,
    totalProjects,
    inProgress,
  } = useContext(ProjectContext);

  const selectedTeamMembersCount = projects.reduce((activeMembers, project) => {
   if(Array.isArray(project?.assignedMember)) {
    project.assignedMember.forEach((member) => activeMembers.add(member));
   }
  

    return activeMembers;
  }, new Set()).size;
  return (
    <div>
      <DashboardSummary
        totalProjects={totalProjects}
        completed={completed}
        inProgress={inProgress}
        activeMembers={selectedTeamMembersCount}
      />
    </div>
  );
};
export default DashboardContainer;
