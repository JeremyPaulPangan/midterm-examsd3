import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      {/* LEFT SIDE - FORM */}
      <div className="form-section">
        <header className="header">
          <img
            src="c:\Users\Win10EducPro\Pictures\images.jfif"
            alt="VITA logo"
            className="logo"
          />
          <div className="company-info">
            <h1>
              <strong>VITA</strong> HEALTH INSURANCE COMPANY
            </h1>
            <p>Your Health, Our Priority</p>
          </div>
        </header>

        <form className="form-grid">
          <div className="form-group">
            <label>Insurance ID:</label>
            <input type="text" placeholder="Enter insurance ID" />
          </div>

          <div className="form-row">
            <div>
              <label>Last Name:</label>
              <input type="text" />
            </div>
            <div>
              <label>First Name:</label>
              <input type="text" />
            </div>
            <div>
              <label>Middle Name:</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-row">
            <div>
              <label>Birthdate:</label>
              <input type="date" />
            </div>
            <div>
              <label>Age:</label>
              <input type="number" />
            </div>
            <div>
              <label>Sex:</label>
              <select>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Address:</label>
            <input type="text" />
          </div>

          <div className="form-row">
            <div>
              <label>Email Address:</label>
              <input type="email" />
            </div>
            <div>
              <label>Contact No.:</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-group">
            <label>Membership Plan:</label>
            <input type="text" />
          </div>
        </form>

        <div className="button-row">
          <button>Add</button>
          <button>Search</button>
          <button>Update</button>
          <button>Delete</button>
        </div>
      </div>

      {/* RIGHT SIDE - COOL DESIGN */}
      <div className="design-section">
        <div className="overlay">
          <h2>Smart Health Protection</h2>
          <p>Stay covered with VITA — secure, reliable, modern health care.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
