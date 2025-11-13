import * as Yup from "yup";

export const recordValidationSchema = Yup.object({
  name: Yup.string()
    .matches(/^[A-Za-z\s'-]{2,20}$/, "Name must be 2–20 letters only")
    .required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10,15}$/, "Phone must be 10–15 digits")
    .required("Phone number is required"),
  position: Yup.string()
    .min(2, "Position must be at least 2 characters")
    .max(30, "Position can’t exceed 30 characters")
    .required("Position is required"),
});
