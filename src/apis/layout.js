import httpInstance from "@/untils/http.js";

export const getCategoryAPI = () => {
  return httpInstance({
    url: "/home/category/head",
    method: "get",
  });
}
