import { BlogPost } from '@/types/blog'

export const blogs: BlogPost[] = [

]

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogs.find(blog => blog.id === id)
}
