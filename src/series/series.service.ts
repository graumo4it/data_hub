{\rtf1\ansi\ansicpg1251\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // src/series/series.service.ts\
import \{ Injectable, NotFoundException \} from '@nestjs/common';\
import \{ PrismaService \} from '../prisma/prisma.service';\
import \{ Series \} from '@prisma/client';\
import \{ ChartDataDto, ChartDataPoint \} from './dto/chart-data.dto';\
import \{ TemporalRangeDto \} from './dto/temporal-range.dto';\
\
@Injectable()\
export class SeriesService \{\
  constructor(private readonly prisma: PrismaService) \{\}\
\
  async findSeriesByIndicatorSlug(indicatorSlug: string): Promise<Series[]> \{\
    return this.prisma.series.findMany(\{\
      where: \{ indicator: \{ slug: indicatorSlug \}, isActive: true \},\
      include: \{\
        frequency: true,\
        unit: true,\
        geography: true,\
      \},\
    \});\
  \}\
\
  async getChartDataForSeries(seriesId: number, range?: TemporalRangeDto): Promise<ChartDataDto> \{\
    const series = await this.prisma.series.findUnique(\{\
      where: \{ id: seriesId \},\
      include: \{\
        indicator: true,\
        unit: true,\
      \},\
    \});\
\
    if (!series) \{\
      throw new NotFoundException(`Series with ID $\{seriesId\} not found`);\
    \}\
\
    const whereClause: any = \{ seriesId \};\
    \
    if (range?.startDate || range?.endDate) \{\
      whereClause.observationDate = \{\};\
      if (range.startDate) whereClause.observationDate.gte = new Date(range.startDate);\
      if (range.endDate) whereClause.observationDate.lte = new Date(range.endDate);\
    \}\
\
    const points = await this.prisma.seriesPoint.findMany(\{\
      where: whereClause,\
      orderBy: \{ observationDate: 'asc' \},\
    \});\
\
    // \uc0\u1052 \u1072 \u1087 \u1087 \u1080 \u1085 \u1075  \u1076 \u1072 \u1085 \u1085 \u1099 \u1093  \u1089 \u1090 \u1088 \u1086 \u1075 \u1086  \u1087 \u1086  \u1087 \u1088 \u1072 \u1074 \u1080 \u1083 \u1072 \u1084  \u1076 \u1086 \u1084 \u1077 \u1085 \u1072 : \u1090 \u1086 \u1083 \u1100 \u1082 \u1086  \u1072 \u1073 \u1089 \u1086 \u1083 \u1102 \u1090 \u1085 \u1099 \u1077  \u1079 \u1085 \u1072 \u1095 \u1077 \u1085 \u1080 \u1103 \
    const chartDataPoints: ChartDataPoint[] = points.map((p) => \{\
      // \uc0\u1050 \u1086 \u1085 \u1074 \u1077 \u1088 \u1090 \u1072 \u1094 \u1080 \u1103  \u1076 \u1072 \u1090  \u1074  ISO \u1089 \u1090 \u1088 \u1086 \u1082 \u1080  (\u1086 \u1090 \u1073 \u1088 \u1072 \u1089 \u1099 \u1074 \u1072 \u1103  \u1074 \u1088 \u1077 \u1084 \u1103 )\
      const toISODate = (d: Date | null) => d ? d.toISOString().split('T')[0] : undefined;\
\
      return \{\
        date: toISODate(p.observationDate) as string,\
        // valueNumeric \uc0\u1101 \u1090 \u1086  Decimal. \u1055 \u1077 \u1088 \u1077 \u1074 \u1086 \u1076 \u1080 \u1084  \u1074  number \u1076 \u1083 \u1103  JSON.\
        value: p.valueNumeric ? p.valueNumeric.toNumber() : null,\
        isRevised: p.isRevised,\
        ...(series.indicator.temporalMode === 'PERIOD' \
             ? \{ periodStart: toISODate(p.periodStart), periodEnd: toISODate(p.periodEnd) \}\
             : \{ asOfDate: toISODate(p.asOfDate) \})\
      \};\
    \});\
\
    return \{\
      seriesId: series.id,\
      indicatorSlug: series.indicator.slug,\
      metricName: series.indicator.name,\
      temporalMode: series.indicator.temporalMode,\
      unit: series.unit.code,\
      data: chartDataPoints,\
    \};\
  \}\
\
  async getKpiSnapshot(seriesIds: number[]) \{\
    // \uc0\u1055 \u1086 \u1083 \u1091 \u1095 \u1077 \u1085 \u1080 \u1077  \u1087 \u1086 \u1089 \u1083 \u1077 \u1076 \u1085 \u1080 \u1093  \u1090 \u1086 \u1095 \u1077 \u1082  \u1076 \u1083 \u1103  \u1074 \u1080 \u1076 \u1078 \u1077 \u1090 \u1086 \u1074 -\u1082 \u1072 \u1088 \u1090 \u1086 \u1095 \u1077 \u1082 \
    const snapshots = await Promise.all(\
      seriesIds.map((id) =>\
        this.prisma.seriesPoint.findFirst(\{\
          where: \{ seriesId: id, valueNumeric: \{ not: null \} \},\
          orderBy: \{ observationDate: 'desc' \},\
          include: \{ series: \{ include: \{ indicator: true, unit: true \} \} \},\
        \})\
      )\
    );\
\
    return snapshots.filter(Boolean).map(s => (\{\
      seriesId: s!.seriesId,\
      indicatorName: s!.series.indicator.name,\
      unit: s!.series.unit.name,\
      latestDate: s!.observationDate.toISOString().split('T')[0],\
      latestValue: s!.valueNumeric?.toNumber(),\
      temporalMode: s!.series.indicator.temporalMode\
    \}));\
  \}\
\}}