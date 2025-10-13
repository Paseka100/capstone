import "./App.css";

import BallotIcon from "@mui/icons-material/Ballot";
import RegisterButton from "./componenets/buttonComponenets";
function App() {
  return (
    <>
      <div class="form-box">
        <div>
          <h1 style={{ textAlign: "center" }}>CAPSTONE</h1>

          <div style={{ textAlign: "center" }}>
            <BallotIcon style={{ fontSize: 60 }} />
          </div>
        </div>

        <form
          action="/submit-form"
          method="post"
          style={{ marginLeft: "50px" }}
        >
          <br></br>
          <br />
          <input
            class="input-box"
            type="text"
            id="username"
            name="username"
            placeholder="Enter your username"
            required
          />

          <br></br>
          <br />
          <input
            class="input-box"
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />
          <br />
          <br />
<div class="button">
          <input type="submit" value="Submit" class="submit-button" />
          <RegisterButton class="submit-button">style={{textAlign:"left"}}></RegisterButton>
          </div>

        </form>
      </div>
    </>
  );
}

export default App;
