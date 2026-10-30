import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { TasksContent } from "../components/common/PageContent";

export default function TeamPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Tasks"
        sub="Assign → Acknowledge → Close Out → Verify & Close"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("m-assign")}
        >
          <i className="fa-solid fa-user-plus" aria-hidden="true" /> Assign Task
        </button>
      </ScreenHeader>
      <TasksContent />
    </div>
  );
}
