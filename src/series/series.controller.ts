{\rtf1\ansi\ansicpg1251\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // src/series/series.controller.ts\
import \{ Controller, Get, Param, ParseIntPipe, Query \} from '@nestjs/common';\
import \{ SeriesService \} from './series.service';\
import \{ TemporalRangeDto \} from './dto/temporal-range.dto';\
\
@Controller('series')\
export class SeriesController \{\
  constructor(private readonly seriesService: SeriesService) \{\}\
\
  @Get('indicator/:slug')\
  async getSeriesByIndicator(@Param('slug') slug: string) \{\
    return this.seriesService.findSeriesByIndicatorSlug(slug);\
  \}\
\
  @Get(':id/chart')\
  async getChartData(\
    @Param('id', ParseIntPipe) id: number,\
    @Query() range: TemporalRangeDto,\
  ) \{\
    return this.seriesService.getChartDataForSeries(id, range);\
  \}\
\
  @Get('kpi-snapshot')\
  async getKpiSnapshot(@Query('ids') ids: string) \{\
    // \uc0\u1054 \u1078 \u1080 \u1076 \u1072 \u1077 \u1090  ids \u1074 \u1080 \u1076 \u1072  ?ids=1,2,3\
    const parsedIds = ids.split(',').map(id => parseInt(id, 10)).filter(id => !isNaN(id));\
    return this.seriesService.getKpiSnapshot(parsedIds);\
  \}\
\}}