import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const FormSubmit = () => {
  const schema = yup.object().shape({
    name: yup
      .string()
      .required("وارد کردن اسم ضروری است  ")
      .min(3, "باید بیشتر از 3 کرکتر باشد"),
    email: yup
      .string()
      .email("ایمیل باید معتبر باشد")
      .required("ایمیل ضروری است"),
    age: yup
      .number()
      .min(18, "سن باید بزرگتر از 18 باشد")
      .max(100)
      .required("وارد کردن سن ضروری است"),
    password: yup
      .string()
      .min(6, "باید حد اقل 6 کرکتر باشد")
      .max(15)
      .required("پسورد ضروری است"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "همراه پسورد باید مطابقت داشته باشد")
      .required(),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const onFormSubmit = (data) => {
    console.log(data);
  };
  return (
    <form className="text-center m-8" onSubmit={handleSubmit(onFormSubmit)}>
      <input
        type="text"
        placeholder="Enter Name..."
        className="border px-2 py-1 m-1"
        {...register("name")}
      />
      <br />
      {errors.name && <p>{errors.name?.message}</p>}
      <input
        type="text"
        placeholder="Enter Email..."
        className="border px-2 py-1 m-1"
        {...register("email")}
      />
      <br />
      {errors.email && <p>{errors.email?.message}</p>}
      <input
        type="number"
        placeholder="Enter Age..."
        className="border px-2 py-1 m-1"
        {...register("age")}
      />
      <br />
      {errors.age && <p>{errors.age?.message}</p>}
      <input
        type="password"
        placeholder="Enter Password..."
        className="border px-2 py-1 m-1"
        {...register("password")}
      />
      <br />
      {errors.password && <p>{errors.password?.message}</p>}
      <input
        type="password"
        placeholder="Enter ConfirmPassword..."
        className="border px-2 py-1 m-1"
        {...register("confirmPassword")}
      />
      <br />
      {errors.confirmPassword && <p>{errors.confirmPassword?.message}</p>}
      <input type="submit" />
    </form>
  );
};

export default FormSubmit;
