import { useState } from "react";
import { useFormik } from "formik";

export default function Comments() {
  const [comments, setComments] = useState([]);

  const formik = useFormik({
    initialValues: {
      username: "",
      remarks: "",
      rating: ""
    },
    onSubmit: (values, { resetForm }) => {
      setComments([...comments, values]);
      resetForm();
    }
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Comment</h2>

      <form onSubmit={formik.handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formik.values.username}
          onChange={formik.handleChange}
        />
        <br /><br />

        <textarea
          name="remarks"
          placeholder="Remarks"
          value={formik.values.remarks}
          onChange={formik.handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={formik.values.rating}
          onChange={formik.handleChange}
        />
        <br /><br />

        <button type="submit">Add Comment</button>
      </form>

      <hr />

      <h3>Comments</h3>
      {comments.map((c, index) => (
        <div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><b>User:</b> {c.username}</p>
          <p><b>Remarks:</b> {c.remarks}</p>
          <p><b>Rating:</b> {c.rating}</p>
        </div>
      ))}
    </div>
  );
};
