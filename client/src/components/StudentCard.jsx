import Card from "./Card";
import Badge from "./Badge";
import LikeButton from "./LikeButton";

function StudentCard({ student, onDelete }) {
  return (
    <Card title={student.name}>
      <p>Age: {student.age}</p>
      <p>Grade: {student.grade}</p>

      {student.enrolled ? (
        <Badge>Enrolled</Badge>
      ) : (
        <Badge variant="warning">Not enrolled</Badge>
      )}

      <div className="actions">
        <LikeButton />
        <button className="btn-small danger" onClick={() => onDelete(student.id)}>
          Delete
        </button>
      </div>
    </Card>
  );
}

export default StudentCard;