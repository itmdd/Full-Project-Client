
import defaultUser from "../Images/user.png";
import { useSelector } from "react-redux";
import Location from "./Location";
const User = () => {
  const user = useSelector((state) => state.users.user);

  const picURL = user?.profilePic
    ? `http://localhost:3001/uploads/${user.profilePic}`
    : defaultUser;

  return (
    <div>
      <img
        src={picURL}
        className="userImage"
        alt="User Profile"
      />
      <p>
        {user?.name}
        <br />
        {user?.email}
        <Location />
      </p>
    </div>
  );
};

export default User;

