import type {  FastifyPluginAsyncZod  } from "fastify-type-provider-zod"
import { db } from "../database/client"
import { courses } from "../database/schema"
import { eq } from "drizzle-orm"
import z from "zod"


export const getCoursesByIdRoute:FastifyPluginAsyncZod = async (server) => {

    server.get('/courses/:id',{
        schema:{
            tags: ['courses'],
                summary: 'Get all courses by id',
                params: z.object({
                    id:z.uuid(),
                }),
                response:{
                    200:z.object({
                        course: z.object({
                            id:z.string(),
                            title:z.string(),
                            description:z.string().nullable(),
                    })
                }),
                404:z.object({ message: z.string() }).describe('Course not found'),
            },
        },
    },async (request,reply)=>{
        
        const courseId = request.params.id
    
        const result = await db.select()
        .from(courses)
        .where(eq(courses.id,courseId))
    
        if (result.length > 0) {
            return{course:result[0]}
        }
    
    
        return reply.status(404).send({message:"Course not found"})
        
    })
}