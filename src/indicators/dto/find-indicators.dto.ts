{\rtf1\ansi\ansicpg1251\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // src/indicators/dto/find-indicators.dto.ts\
import \{ IsOptional, IsString, IsBoolean, IsInt, Min \} from 'class-validator';\
import \{ Type, Transform \} from 'class-transformer';\
\
export class FindIndicatorsFilterDto \{\
  @IsOptional()\
  @IsString()\
  categorySlug?: string;\
\
  @IsOptional()\
  @IsString()\
  search?: string;\
\
  @IsOptional()\
  @Transform((\{ value \}) => value === 'true' || value === true)\
  @IsBoolean()\
  isPublished?: boolean;\
\
  @IsOptional()\
  @Type(() => Number)\
  @IsInt()\
  @Min(1)\
  page?: number = 1;\
\
  @IsOptional()\
  @Type(() => Number)\
  @IsInt()\
  @Min(1)\
  limit?: number = 20;\
\}}