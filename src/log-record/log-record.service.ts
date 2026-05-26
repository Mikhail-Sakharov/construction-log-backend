import {Prisma} from '@prisma/client';
import {Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from '../prisma.service';
import {CreateLogRecordDto} from './dto/create-log-record.dto';
import {QueryLogRecordDto} from './dto/query-log-record.dto';

@Injectable()
export class LogRecordService {
  constructor(private prisma: PrismaService) {}

  create(createLogRecordDto: CreateLogRecordDto) {
    return this.prisma.logRecord.create({
      data: createLogRecordDto,
      include: {workType: true},
    });
  }

  findAll(query: QueryLogRecordDto) {
    const {startDate, endDate} = query;
    const where: Prisma.LogRecordWhereInput = {};

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = startDate;
      if (endDate) where.date.lte = endDate;
    }

    return this.prisma.logRecord.findMany({
      where,
      include: {workType: true},
      orderBy: {date: 'desc'},
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.logRecord.findUnique({
      where: {id},
      include: {workType: true},
    });
    if (!record) {
      throw new NotFoundException(`Запись в журнале с ID ${id} не найдена`);
    }
    return record;
  }

  async update(id: number, updateLogRecordDto: Partial<CreateLogRecordDto>) {
    await this.findOne(id); // Проверяем, существует ли запись
    return this.prisma.logRecord.update({
      where: {id},
      data: updateLogRecordDto,
      include: {workType: true},
    });
  }

  async remove(id: number) {
    await this.findOne(id); // Проверяем, существует ли запись
    return this.prisma.logRecord.delete({
      where: {id},
    });
  }
}
