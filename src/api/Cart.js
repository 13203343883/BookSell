import request from "@/utils/request";

export const GetCart = () => {
    return request.get("/Cart");
}
export const AddToCart = (data) => {
    return request.post("/Cart/items", data);
}
export const RemoveFromCart = (id) => {
    return request.delete(`/Cart/items/${id}`);
}
export const UpdateCartItem = (id, data) => {
    return request.put(`/Cart/items/${id}`, data);
}