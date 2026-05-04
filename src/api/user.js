import request from "@/utils/request";



export const Login = (data) => {
    return request.post("/User/Login", data);
};

export const Register = (data) => {
    return request.post("/User/Register", data);
};
