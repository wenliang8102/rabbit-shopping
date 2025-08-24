import httpInstance from "@/untils/http.js";

export const getCategoryAPI = (id) => {
  return httpInstance({
    url: `/category`,
    method: 'GET',
    params: {
      id
    }
  })
}
