import React from "react";

export default function Dashboard() {
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Inter, sans-serif", background: "#f5f7fb" }}>
      
      {/* Sidebar */}
      <div style={{ width: "220px", background: "#fff", padding: "20px", borderRight: "1px solid #eee" }}>
        <h3>PharmaCRM AI</h3>
        <p style={{ color: "#888", fontSize: "12px" }}>Sales Representative</p>

        <div style={{ marginTop: "20px" }}>
          <p>Dashboard</p>
          <p style={{ fontWeight: "bold", color: "#2563eb" }}>Interactions</p>
          <p>HCP Directory</p>
          <p>Analytics</p>
          <p>Samples</p>
          <p>Settings</p>
        </div>

        <button style={{
          marginTop: "30px",
          width: "100%",
          padding: "10px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}>
          New Interaction
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        {/* Topbar */}
        <div style={{ padding: "15px", background: "#fff", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between" }}>
          <input placeholder="Search..." style={{ padding: "8px", width: "300px" }} />
          <button style={{ background: "#2563eb", color: "white", padding: "8px 14px", borderRadius: "6px", border: "none" }}>
            Sync Data
          </button>
        </div>

        {/* Content Area */}
        <div style={{ display: "flex", padding: "20px", gap: "20px" }}>

          {/* LEFT - FORM (75%) */}
          <div style={{ flex: 3 }}>

            <h2>Log HCP Interaction</h2>

            {/* Card */}
            <div style={card}>
              <h3>General Info</h3>

              <input style={input} placeholder="HCP Name" />
              <select style={input}>
                <option>Meeting</option>
                <option>Call</option>
                <option>Email</option>
              </select>

              <input type="date" style={input} />
              <input placeholder="Attendees" style={input} />
            </div>

            <div style={card}>
              <h3>Discussion</h3>

              <input style={input} placeholder="Topics Covered" />
              <textarea style={input} placeholder="Detailed Notes" />
            </div>

            <div style={card}>
              <h3>Materials & Samples</h3>

              <input style={input} placeholder="Materials Shared" />
              <input style={input} placeholder="Samples Delivered" />
            </div>

            <div style={card}>
              <h3>Outcomes & Follow-up</h3>

              <textarea style={input} placeholder="Outcomes" />
              <textarea style={input} placeholder="Follow-up Actions" />
            </div>

            <button style={{
              marginTop: "10px",
              padding: "12px",
              width: "100%",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "8px"
            }}>
              Save Interaction
            </button>

          </div>

          {/* RIGHT - AI CHAT (25%) */}
          <div style={{ flex: 1, background: "#fff", borderRadius: "10px", padding: "15px", height: "80vh" }}>
            <h3>AI Assistant</h3>
            <p style={{ color: "green", fontSize: "12px" }}>ONLINE</p>

            <div style={{ marginTop: "20px" }}>
              <div style={chatLeft}>Hello! How was the meeting?</div>
              <div style={chatRight}>It was productive...</div>
            </div>

            <div style={{ position: "absolute", bottom: "20px", width: "20%" }}>
              <input placeholder="Type message..." style={{ width: "100%", padding: "10px" }} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "20px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const chatLeft = {
  background: "#eee",
  padding: "10px",
  borderRadius: "10px",
  marginBottom: "10px",
  width: "80%"
};

const chatRight = {
  background: "#2563eb",
  color: "#fff",
  padding: "10px",
  borderRadius: "10px",
  marginBottom: "10px",
  marginLeft: "auto",
  width: "80%"
};