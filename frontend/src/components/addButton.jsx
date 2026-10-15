import { Link } from "react-router-dom";
import AddButtonIcon from "../assets/addbutton.svg";

export default function AddButton() {
  return (
    <Link to="note/new" className="floating-button">
      <img src={AddButtonIcon} alt="create" />
    </Link>
  );
}
