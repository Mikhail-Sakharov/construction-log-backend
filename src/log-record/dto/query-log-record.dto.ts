import {IsOptional} from 'class-validator';
import {Type} from 'class-transformer';

export class QueryLogRecordDto {
  @IsOptional()
  @Type(() => Date)
  startDate?: Date;

  @IsOptional()
  @Type(() => Date)
  endDate?: Date;
}
