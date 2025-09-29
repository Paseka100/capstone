import "./App.css";

function App() {
  return (
    <>
      <div>
        <h1 style={{ textAlign: "center" }}>CAPSTONE</h1>
      </div>

      <form action="/submit-form" method="post" style={{ marginLeft: "50px" }}>
        <label htmlFor="username">Username:</label>
        <br />
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Enter your username"
          required
        />
        <br />
        <br />

        <label htmlFor="email">Email:</label>
        <br />
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required
        />
        <br />
        <br />


        <input type="submit" value="Submit" />
      </form>
    </>
  );
}

export default App;
