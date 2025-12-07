import { PrismaClient } from "@prisma/client/extension";
import { withAccelerate } from "@prisma/extension-accelerate";


/*const connectionString = `${process.env.DATABASE_URL}`

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

export { prisma }*/

const globalForPrisma = globalThis as unknown as {prisma: PrismaClient}

export const prisma = globalForPrisma.prisma || new PrismaClient().$extends(withAccelerate())

if (process.env.DATABASE_URL != "production") globalForPrisma.prisma = prisma