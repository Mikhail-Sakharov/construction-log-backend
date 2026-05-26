import {Module} from '@nestjs/common';
import {AppController} from './app.controller';
import {AppService} from './app.service';
import {PrismaModule} from './prisma.module';
import {WorkTypeModule} from './work-type/work-type.module';
import {LogRecordModule} from './log-record/log-record.module';

@Module({
  imports: [PrismaModule, WorkTypeModule, LogRecordModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
