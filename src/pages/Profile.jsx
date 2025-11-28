import Card from "../components/Card";
import Button from "../components/Button";

const Profile = () => {
  return (
    <div>
      <h1>Profile Page</h1>

      <Card title="User Info" bg="#ffe0b2">
        <p>Name: Ramya</p>

        <Button
          text="Edit"
          bg="orange"
          color="black"
          onClick={() => alert("Edit button clicked")}
        />

        <Button
          text="Logout"
          bg="red"
          color="white"
          onClick={() => alert("Logout button clicked")}
        />
      </Card>
    </div>
  );
};

export default Profile;
