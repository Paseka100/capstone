import "./App.css";
import AutoStoriesIcon from '@mui/icons-material/AutoStories';


function App() {
  return (
    <>
    <div class='form-box'> 
      <div>
        <h1 style={{ textAlign: "center" }}>CAPSTONE</h1>
     
      </div>

      <form action="/submit-form" method="post" style={{ marginLeft: "50px" }}>
        <br></br>
        <br />
        <input class='input-box'
          type="text"
          id="username"
          name="username"
          placeholder="Enter your username"
          required
        />
   
       

        <br></br>
        <br />
        <input  class='input-box'
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required
        />
        <br />
        <br />

        <input type="submit" value="Submit"  class='submit-button'/>
      </form>
      </div>
    </>
  
  );
 
}

export default App;
