import React from "react";

export default function Settings() {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <h3>Settings</h3>
      </div>

      <div className="dashboard-settings-grid">
        <div className="dashboard-form-group">
          <label>Full Name</label>
          <input type="text" placeholder="Enter full name" />
        </div>

        <div className="dashboard-form-group">
          <label>Email Address</label>
          <input type="email" placeholder="Enter email address" />
        </div>

        <div className="dashboard-form-group">
          <label>Phone Number</label>
          <input type="text" placeholder="Enter phone number" />
        </div>

        <div className="dashboard-form-group">
          <label>Department</label>
          <input type="text" placeholder="Enter department" />
        </div>

        <div className="dashboard-form-group dashboard-full-width">
          <label>Address</label>
          <textarea rows="5" placeholder="Enter address"></textarea>
        </div>
      </div>

      <div className="dashboard-settings-actions">
        <button className="dashboard-secondary-btn">Cancel</button>
        <button className="dashboard-primary-btn">Save Changes</button>
      </div>
    </div>
  );
}