import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsPositive,
  IsInt,
} from 'class-validator';
import {Type} from 'class-transformer';

export class CreateLogRecordDto {
  @IsNotEmpty()
  @Type(() => Date)
  date!: Date;

  @IsNumber()
  @IsPositive()
  volume!: Float32Array;

  @IsString()
  @IsNotEmpty()
  workerName!: string;

  @IsInt()
  @IsPositive()
  workTypeId!: number;
}
