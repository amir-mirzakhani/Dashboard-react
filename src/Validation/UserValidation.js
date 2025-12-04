import * as yup from "yup";
export const UserSchema = yup.object().shape({
  username: yup.string().required("Username must be filled"),
  email: yup.string().email().required("Email must be filled"),
  password: yup
    .string()
    .min(8, "Password must be 8 or more characters")
    .required("Password must be filled"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirmation password must be filled"),
});
