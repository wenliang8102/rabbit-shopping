import httpInstance from "@/untils/http.js";

export function getHotAPI() {
  return httpInstance({
    url: '/home/hot',
    method: 'GET'
  })
}


export  const getBannerAPI=(params={})=>{
  const { distributionSite='1'}=params
  return httpInstance({
    url:'/home/banner',
    method:'GET',
    params:{distributionSite}
  })
}

/**
 * @description: 获取新鲜好物
 * @param {*}
 * @return {*}
 */
export const findNewAPI = () => {
  return httpInstance({
    url:'/home/new'
  })
}

export const getGoodsAPI = () => {
  return httpInstance({
    url: '/home/goods'
  })
}
