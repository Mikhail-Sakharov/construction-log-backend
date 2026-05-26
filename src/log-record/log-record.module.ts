import {Module} from '@nestjs/common';
import {LogRecordService} from './log-record.service';
import {LogRecordController} from './log-record.controller';

@Module({
  controllers: [LogRecordController],
  providers: [LogRecordService],
})
export class LogRecordModule {}
