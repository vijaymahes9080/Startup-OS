import { IsInt, IsNumber, IsString, Min, MinLength } from 'class-validator';
import type { FinanceInput } from '@startup-os/shared';

export class CreateStartupDto {
  @IsString()
  @MinLength(2)
  name!: string;
}

export class SaveIdeaDto {
  @IsString()
  @MinLength(5)
  idea!: string;
}

export class SaveFinanceDto implements FinanceInput {
  @IsNumber()
  @Min(0)
  productPrice!: number;

  @IsInt()
  @Min(0)
  expectedUsers!: number;

  @IsNumber()
  @Min(0)
  monthlyExpenses!: number;

  @IsNumber()
  @Min(0)
  employeeSalaries!: number;

  @IsNumber()
  @Min(0)
  marketingBudget!: number;

  @IsNumber()
  @Min(0)
  infrastructureCost!: number;

  @IsNumber()
  @Min(0)
  cashOnHand!: number;
}

export class AnalyzeCompetitorsDto {
  @IsString()
  @MinLength(5)
  idea!: string;
}
