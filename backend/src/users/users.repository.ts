import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { prisma } from "../db/pg.db";


@Injectable()
export class UsersRepository {
        // create(data: CreateUserDto) {
        //         return prisma.user.create({data}).catch((err: any) => {
        //                 throw new Error(err?.message);
        //         });
        // }
        // getAll(skip: number, limit: number) {
        //         return prisma.user.findMany({
        //                 skip,
        //                 take: limit
        //         });
        // }
}