import React, { useState, useEffect } from "react";
import "../App.css";

function Form({ autoData }) {
  const [hcp, setHcp] = useState("");
  const [type, setType] = useState("Meeting");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [attendees, setAttendees] = useState("");
  const [topics, setTopics] = useState("");
  const [notes, setNotes] = useState("");
  const [materials, setMaterials] = useState("");
  const [samples, setSamples] = useState("");
  const [sentiment, setSentiment] = useState("");
  const [outcomes, setOutcomes] = useState("");
  const [followUp, setFollowUp] = useState("");

  // 🔥 AI Autofill
  useEffect(() => {
    if (autoData) {
      setHcp(autoData.hcp_name || "");
      setType(autoData.interaction_type || "Meeting");
      setNotes(autoData.notes || "");
      setFollowUp(autoData.follow_up || "");
    }
  }, [autoData]);

  return (
    <div className="form-container">
      <h2>Log HCP Interaction</h2>

      {/* General Info */}
      <h3>General Info</h3>
      <input placeholder="HCP Name" value={hcp} onChange={(e) => setHcp(e.target.value)} />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Meeting</option>
        <option>Call</option>
        <option>Email</option>
      </select>

      <div className="row">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </div>

      <input
        placeholder="Attendees (comma separated)"
        value={attendees}
        onChange={(e) => setAttendees(e.target.value)}
      />

      {/* Discussion */}
      <h3>Discussion</h3>
      <input
        placeholder="Topics Covered (e.g. Clinical Trial, Product Efficacy)"
        value={topics}
        onChange={(e) => setTopics(e.target.value)}
      />

      <textarea
        placeholder="Detailed Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      {/* Materials */}
      <h3>Materials & Samples</h3>
      <input
        placeholder="Materials Shared"
        value={materials}
        onChange={(e) => setMaterials(e.target.value)}
      />

      <input
        placeholder="Samples Distributed"
        value={samples}
        onChange={(e) => setSamples(e.target.value)}
      />

      {/* Sentiment */}
      <h3>Sentiment</h3>
      <div className="radio-group">
        <label>
          <input type="radio" value="Positive" onChange={(e) => setSentiment(e.target.value)} />
          Positive
        </label>
        <label>
          <input type="radio" value="Neutral" onChange={(e) => setSentiment(e.target.value)} />
          Neutral
        </label>
        <label>
          <input type="radio" value="Negative" onChange={(e) => setSentiment(e.target.value)} />
          Negative
        </label>
      </div>

      {/* Outcomes */}
      <h3>Outcomes</h3>
      <textarea
        placeholder="Key outcomes or agreements"
        value={outcomes}
        onChange={(e) => setOutcomes(e.target.value)}
      />

      {/* Follow-up */}
      <h3>Follow-up Actions</h3>
      <textarea
        placeholder="Next steps"
        value={followUp}
        onChange={(e) => setFollowUp(e.target.value)}
      />

      <button className="save-btn">Save Interaction</button>
    </div>
  );
}

export default Form;