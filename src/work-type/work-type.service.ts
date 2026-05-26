import {Injectable} from '@nestjs/common';
import {PrismaService} from '../prisma.service';

@Injectable()
export class WorkTypeService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.workType.findMany({
      orderBy: {name: 'asc'},
    });
  }
}
