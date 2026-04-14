{\rtf1\ansi\ansicpg1251\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // src/indicators/indicators.controller.ts\
import \{ Controller, Get, Param, Query \} from '@nestjs/common';\
import \{ IndicatorsService \} from './indicators.service';\
import \{ FindIndicatorsFilterDto \} from './dto/find-indicators.dto';\
\
@Controller('indicators')\
export class IndicatorsController \{\
  constructor(private readonly indicatorsService: IndicatorsService) \{\}\
\
  @Get()\
  async getIndicators(@Query() filters: FindIndicatorsFilterDto) \{\
    return this.indicatorsService.findMany(filters);\
  \}\
\
  @Get(':slug')\
  async getIndicatorBySlug(@Param('slug') slug: string) \{\
    return this.indicatorsService.findOneBySlug(slug);\
  \}\
\}}