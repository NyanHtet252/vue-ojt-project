<template>
    <div class="outside">
        <div class="container mt-5">
            <h2>User Registration Form</h2>

            <Form @submit="onSubmit" :validation-schema="schema">
                <div class="mb-3">
                    <label for="name" class="form-label">Name</label>
                    <Field id="name" name="name" type="text" class="form-control" placeholder="Enter your name" />
                    <ErrorMessage name="name" class="text-danger" />
                </div>
                <div class="mb-3">
                    <label for="email" class="form-label">Email</label>
                    <Field id="email" name="email" type="email" class="form-control" placeholder="Enter your email" />
                    <ErrorMessage name="email" class="text-danger" />
                </div>
                <div class="mb-3">
                    <label for="password" class="form-label">Password</label>
                    <Field id="password" name="password" type="password" class="form-control"
                        placeholder="Enter your password" />
                    <ErrorMessage name="password" class="text-danger" />
                </div>
                <div class="mb-3">
                    <label for="confirmPassword" class="form-label">Confirm Password</label>
                    <Field id="confirmPassword" name="confirmPassword" type="password" class="form-control"
                        placeholder="Enter your confirm password" />
                    <ErrorMessage name="confirmPassword" class="text-danger" />
                </div>
                <div class="mb-3">
                     <label for="dob" class="form-label">Birthday</label>
                    <Field id="dob" name="dob" type="date" class="form-control" />
                    <ErrorMessage name="dob" class="text-danger" />
                </div>
                <button type="submit" class="btn">Register</button>
            </Form>
        </div>
    </div>
</template>

<script setup>
import { Form, Field, ErrorMessage } from "vee-validate"
import * as yup from "yup"

const schema = yup.object({
    name: yup.string().required("Name is required").min(3, "At least 3 characters"),
    email: yup.string().required("Email is required").email("Must be a valid email"),
    password: yup.string().required("Password is required").min(6, "At least 6 characters"),
    confirmPassword: yup.string().required("Confirm Password is required").oneOf([yup.ref("password")], "Passwords must match"),
    dob:yup.date().required("Date of birth is required").test("is-18","You must be at least 18 years old",(value)=>checkAge(value)),
});

const onSubmit = (values) => {
    alert("Form Submitted!\n" + JSON.stringify(values, null, 2));
};

const checkAge=(value)=>{
    if(!value) return false;
    const today=new Date();
    const dob=new Date(value);
    const age=today.getFullYear() - dob.getFullYear();
    const m=today.getMonth()-dob.getMonth();
    const realAge= m < 0 || ( m === 0 && today.getDate() < dob.getDate()) ? age - 1 : age;
    return realAge >=18;
}
</script>

<style>
.text-danger {
    font-size: 0.9rem;
    color: red;
}

.outside {
    background: linear-gradient(135deg, #74ebd5 0%, #9face6 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 100px;
    border-radius: 3px;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);

}

.container {
    padding: 2rem 2.5rem;
}

h2 {
    text-align: center;
    margin-bottom: 10px;
    color: #333;
    font-weight: 700;
}

label {
    display: block;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #444;
}

.form-control {
    width: 100%;
    padding: 0.6rem 0.75rem;
    border: 2px solid #ddd;
    border-radius: 8px;
    font-size: 0.95rem;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.form-control:focus {
    outline: none;
    border-color: #6a5acd;
    box-shadow: 0 0 6px rgba(106, 90, 205, 0.3);
}

.btn {
    margin-top: 15px;
    width: 100%;
    margin-left: 15px;
    background-color: #6a5acd;
    color: white;
    padding: 0.7rem;
    font-size: 1rem;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.1s ease;
}
.btn:hover {
  background-color: #5849c2;
}

.btn:active {
  transform: scale(0.97);
}
</style>