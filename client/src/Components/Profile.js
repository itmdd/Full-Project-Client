
import {
  Form,
  FormGroup,
  Input,
  Label,
  Button,
  Container,
  Row,
  Col,
} from "reactstrap";

import User from "./User";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateUserProfile } from "../Features/UserSlice";

const Profile = () => {
  const user = useSelector((state) => state.users.user);

  const [userName, setUserName] = useState("");
  const [pwd, setPwd] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      setUserName(user.name || "");
      setPwd("");
      setConfirmPassword("");
    }
  }, [user]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfilePic(file);
    }
  };

  const handleUpdate = async (event) => {
  event.preventDefault();

  if (!user) {
    alert("Please login again");
    return;
  }

  if (pwd && pwd !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    let imageData = null;

    if (profilePic) {
      imageData = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(profilePic);
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
      });
    }

    const userData = {
      email: user.email,
      name: userName,
      password: pwd,
      profilePic: imageData,
    };

    await dispatch(updateUserProfile(userData)).unwrap();

    alert("Profile updated successfully!");
    navigate("/profile");

  } catch (error) {
    console.error("Profile update error:", error);
    alert(error || "Unable to update profile");
  }
};

  if (!user) {
    return <p>Please login to view your profile.</p>;
  }

  return (
    <Container fluid>
      <h1>Profile</h1>

      <Row>
        <Col md={2}>
          <User />
        </Col>

        <Col md={4}>
          <h5>Update Profile</h5>

          <Form onSubmit={handleUpdate}>
            <FormGroup>
              <Label>Profile Picture</Label>
              <Input
                type="file"
                name="profilePic"
                accept="image/*"
                onChange={handleFileChange}
              />
            </FormGroup>

            <FormGroup>
              <Label for="name">Name</Label>
              <Input
                id="name"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Label for="password">New Password</Label>
              <Input
                id="password"
                type="password"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                placeholder="password"
              />
            </FormGroup>

            <FormGroup>
              <Label for="confirmPassword">
                Confirm New Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
              />
            </FormGroup>

            <Button color="primary" type="submit">
              Update Profile
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
