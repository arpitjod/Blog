import {prisma} from "../lib/prisma"
export function getAllBlogs(){
    return prisma.blog.findMany({
        where:{
             published:true
        },
        orderBy:{
            createdAt:"desc"
        },
        select: {
            id: true,
            title: true,
            excerpt: true,
            createdAt: true,
            imageURL: true, // only if you have this field,
            slug:true
    },
    })
}