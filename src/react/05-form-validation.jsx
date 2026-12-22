import { useState } from "react";

const FIELDS = ["name", "email", "password"];

// Pure function: takes values, returns errors
function validate({ name, email, password }) {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email";
  if (password.length < 8) errors.password = "Minimum 8 characters";
  return errors;
}

const fakeApi = () => new Promise((resolve) => setTimeout(resolve, 1000));

export default function SignupForm() {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [touched, setTouched] = useState({}); // fields the user has already left
  const [status, setStatus] = useState("idle"); // idle | saving | done

  const errors = validate(values); // not state, calculated on every render

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });
    if (Object.keys(errors).length) return;

    setStatus("saving");
    await fakeApi(values);
    setStatus("done");
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      {FIELDS.map((field) => (
        <div key={field}>
          <input
            placeholder={field}
            type={field === "password" ? "password" : "text"}
            value={values[field]}
            onChange={(e) => setValues({ ...values, [field]: e.target.value })}
            onBlur={() => setTouched({ ...touched, [field]: true })}
            aria-invalid={Boolean(touched[field] && errors[field])}
          />
          {touched[field] && errors[field] && <p className="error">{errors[field]}</p>}
        </div>
      ))}
      <button disabled={status === "saving"}>{status === "saving" ? "Saving..." : "Sign up"}</button>
      {status === "done" && <p className="success">Account created</p>}
    </form>
  );
}
