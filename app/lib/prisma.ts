/*adapter banao connect it with the url->uske baad globalPg bnao fir prisma define karo fir */
import {PrismaClient} from "../generated/prisma/client"
import {PrismaPg} from "@prisma/adapter-pg"

export const adapter=new PrismaPg({
    connectionString:process.env.DATABASE_URL!
})
export const globalPg=global as unknown as ({
    prisma:PrismaClient;
})
export const prisma=globalPg.prisma || new PrismaClient({
    adapter
})
if(process.env.NODE_ENV!="production") globalPg.prisma=prisma;

export default prisma;