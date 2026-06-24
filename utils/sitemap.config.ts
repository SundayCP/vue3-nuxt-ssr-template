import process from 'node:process'
import axios from 'axios'

const BASE_URL = process.env.NODE_ENV === 'production'
  ? 'https://www.ejetselection.com'
  : 'http://47.99.151.233:9302'

export const sitemapConfig = {
  hostname: BASE_URL,
  // 静态路由
  staticRoutes: [
    {
      loc: '/',
      priority: 1,
    },
    {
      loc: '/blog',
      priority: 0.8,
    },
    {
      loc: '/register',
      priority: 0.8,
    },
    {
      loc: '/collections',
      priority: 0.8,
    },
    {
      loc: '/about',
      priority: 0.8,
    },
    {
      loc: '/service',
      priority: 0.8,
    },
    {
      loc: '/policy',
      priority: 0.8,
    },
    {
      loc: '/suppliers/all-brands',
      priority: 0.8,
    },
    {
      loc: '/contact',
      priority: 0.8,
    },
  ],

  // 动态路由生成函数
  async generateDynamicRoutes() {
    const routes: any[] = []
    try {
      // 获取品牌列表
      const { data: brandData }: any = await axios.get(`${BASE_URL}/client/brand/list/default`, { params: { pageSize: 10000, pageNo: 1 } })
      if (brandData.code === 200) {
        brandData.result.records.forEach((brand: any) => {
          routes.push({
            loc: `${BASE_URL}/brand/${brand.id}`,
            priority: 0.7,
          })
        })
      }
      // 获取专题列表
      const { data: featuredData }: any = await axios.get(`${BASE_URL}/client/topic/list`, { params: { pageSize: 10000, pageNo: 1 } })
      if (featuredData.code === 200) {
        featuredData.result.records.forEach((item: any) => {
          routes.push({
            loc: `${BASE_URL}/collections/${item.slug}`,
            priority: 0.7,
          })
        })
      }
      // 获取分类列表
      const { data: categoryData }: any = await axios.get(`${BASE_URL}/client/category/merchandise`, { params: { all: false, pageSize: 10000, pageNo: 1 } })
      if (categoryData.code === 200) {
        categoryData.result.forEach((item: any) => {
          routes.push({
            loc: `${BASE_URL}/categories/${item.slug}`,
            priority: 0.7,
          })
        })
      }
      // 获取博客列表
      const { data: blogData }: any = await axios.get(`${BASE_URL}/client/content/list`, { params: { pageSize: 10000, pageNo: 1 } })
      if (blogData.code === 200) {
        blogData.result.records.forEach((item: any) => {
          routes.push({
            loc: `${BASE_URL}/blog/${item.slug}`,
            priority: 0.7,
          })
        })
      }

      // 获取商品列表
      const { data: productData }: any = await axios.post(`${BASE_URL}/client/merchandise/list/default`, {}, { params: { pageSize: 10000, pageNo: 1 } })
      if (productData.code === 200) {
        productData.result.records.forEach((item: any) => {
          routes.push({
            loc: `${BASE_URL}/product/${item.id}`,
            priority: 0.7,
          })
        })
      }
    }
    catch (error) {
      console.error('Error fetching brands:', error)
    }
    return routes
  },
}
