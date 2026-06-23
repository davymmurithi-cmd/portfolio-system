import { useEffect, useState } from "react";
import { supabase } from "../supabase";

function WorkWithMe({ setShowProposal }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    projectType: "",
    budget: "",
    description: "",
  });

  // 🔒 lock background scroll when modal opens
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { fullname, email, projectType, budget, description } = formData;

    if (!fullname || !email || !projectType || !budget || !description) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("proposals")
      .insert([{ ...formData }]);

    setLoading(false);

    if (error) {
      console.error("Supabase proposal insert error:", error);
      alert(`Failed to send proposal: ${error.message}`);
      return;
    }

    console.log("Proposal insert success:", data);
    alert("Proposal sent successfully!");
    setShowProposal(false);
  };

  return (
    <div className="proposal-overlay" onClick={() => setShowProposal(false)}>
      <div
        className="proposal-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-btn"
          onClick={() => setShowProposal(false)}
        >
          ×
        </button>

        <h2>Project Proposal</h2>
        <p className="work-text">
          Tell me about your idea and I’ll get back to you.
        </p>

        <form className="proposal-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={formData.fullname}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <select
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
          >
            <option value="">Project Type</option>
            <option value="Website">Website Development</option>
            <option value="React App">React Application</option>
            <option value="Backend">Python Backend</option>
            <option value="Cybersecurity">Cybersecurity Consultation</option>
          </select>

          <input
            type="text"
            name="budget"
            placeholder="Budget Range (e.g $100 - $500)"
            value={formData.budget}
            onChange={handleChange}
          />

          <textarea
            rows="5"
            name="description"
            placeholder="Describe your project..."
            value={formData.description}
            onChange={handleChange}
          />

          <button className="proposal-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Proposal"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default WorkWithMe;