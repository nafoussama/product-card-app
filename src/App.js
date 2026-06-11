import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Card from "react-bootstrap/Card";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "John"; // Change to "" to see "Hello, there!"

function App() {
  return (
    <div className="app-container">
      <Card className="product-card shadow-lg">
        <Image />

        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="greeting">
        <h3>
          Hello, {firstName ? firstName : "there!"}
        </h3>

        {firstName && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt="profile"
            className="profile-image"
          />
        )}
      </div>
    </div>
  );
}

export default App;