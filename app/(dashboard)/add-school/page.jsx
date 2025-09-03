"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("School name is required"),
  address: yup.string().required("Address is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  contact: yup
    .number()
    .typeError("Contact must be a number")
    .positive("Contact must be positive")
    .integer("Contact must be integer")
    .required("Contact is required"),
  email_id: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  image: yup.mixed().required("Image is required"),
});

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("contact", data.contact);
      formData.append("email_id", data.email_id);
      formData.append("image", data.image[0]);

      const response = await fetch("/api/schools", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        alert("School added successfully!");
        reset();
      } else {
        alert("Error adding school");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding school");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ marginBottom: "1rem" }}>Add New School</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <div>
          <label>School Name</label>
          <input
            {...register("name")}
            className="input-fields"
            style={{ width: "100%",  }}
          />
          {errors.name && (
            <span style={{ color: "red" }}>{errors.name.message}</span>
          )}
        </div>

        <div>
          <label>Address</label>
          <textarea
          className="input-fields"
            {...register("address")}
            style={{ width: "100%",  }}
          />
          {errors.address && (
            <span style={{ color: "red" }}>{errors.address.message}</span>
          )}
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <div style={{ flex: 1 }}>
            <label>City</label>
            <input
            className="input-fields"
              {...register("city")}
              style={{ width: "100%",  }}
            />
            {errors.city && (
              <span style={{ color: "red" }}>{errors.city.message}</span>
            )}
          </div>

          <div style={{ flex: 1 }}>
            <label>State</label>
            <input
            className="input-fields"
              {...register("state")}
              style={{ width: "100%",  }}
            />
            {errors.state && (
              <span style={{ color: "red" }}>{errors.state.message}</span>
            )}
          </div>
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <div style={{ flex: 1 }}>
            <label>Contact Number</label>
            <input
            className="input-fields"
              type="number"
              {...register("contact")}
            />
            {errors.contact && (
              <span style={{ color: "red" }}>{errors.contact.message}</span>
            )}
          </div>

          <div style={{ flex: 1 }}>
            <label>Email</label>
            <input
              type="email"
              className="input-fields"
              {...register("email_id")}
              style={{ width: "100%",  }}
            />
            {errors.email_id && (
              <span style={{ color: "red" }}>{errors.email_id.message}</span>
            )}
          </div>
        </div>

        <div>
          <label>School Image</label>
          <input
            type="file"
            accept="image/*"
            {...register("image")}
            style={{ width: "100%"}}
          />
          {errors.image && (
            <span style={{ color: "red" }}>{errors.image.message}</span>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: "0.75rem",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            marginTop : "5px"
          }}
        >
          Add School
        </button>
      </form>
    </div>
  );
}
