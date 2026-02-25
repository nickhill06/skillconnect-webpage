import { useState } from "react";

function Register() {
  const [role, setRole] = useState("Recruiter");

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        <form>
          <input type="text" placeholder="Username" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Recruiter">Recruiter</option>
            <option value="Freelancer">Freelancer</option>
          </select>

          {role === "Recruiter" && (
            <>
              <input type="text" placeholder="Company Name" />
              <input type="text" placeholder="Company Website" />
            </>
          )}

          <button type="submit">Register</button>

          <p>
            Already have an account? <span className="login">Login</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;