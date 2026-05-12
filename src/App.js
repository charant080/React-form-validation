import React, { useState } from "react";

function FormValidation() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      alert("Form submitted successfully!");
      console.log(form);
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "auto",
        border: "2px solid black",
        padding: "20px",
        borderRadius: "10px"
      }}
    >
      <h2>React Form</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Name:</label><br />

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <p style={{ color: "red" }}>
            {errors.name}
          </p>
        </div>

        <div>
          <label>Email:</label><br />

          <input
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <p style={{ color: "red" }}>
            {errors.email}
          </p>
        </div>

        <div>
          <label>Password:</label><br />

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />

          <p style={{ color: "red" }}>
            {errors.password}
          </p>
        </div>

        <button type="submit">
          Submit
        </button>

      </form>
    </div>
  );
}

export default FormValidation;
