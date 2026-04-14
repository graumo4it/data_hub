{\rtf1\ansi\ansicpg1251\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // src/indicators/indicators.service.ts\
import \{ Injectable, NotFoundException \} from '@nestjs/common';\
import \{ PrismaService \} from '../prisma/prisma.service';\
import \{ FindIndicatorsFilterDto \} from './dto/find-indicators.dto';\
import \{ Indicator \} from '@prisma/client';\
\
@Injectable()\
export class IndicatorsService \{\
  constructor(private readonly prisma: PrismaService) \{\}\
\
  async findMany(filters: FindIndicatorsFilterDto): Promise<\{ data: Indicator[]; total: number \}> \{\
    const \{ categorySlug, search, isPublished, page = 1, limit = 20 \} = filters;\
    const skip = (page - 1) * limit;\
\
    const whereClause: any = \{\};\
\
    if (isPublished !== undefined) \{\
      whereClause.isPublished = isPublished;\
    \}\
\
    if (categorySlug) \{\
      whereClause.category = \{ slug: categorySlug \};\
    \}\
\
    if (search) \{\
      whereClause.name = \{ contains: search, mode: 'insensitive' \};\
    \}\
\
    const [data, total] = await Promise.all([\
      this.prisma.indicator.findMany(\{\
        where: whereClause,\
        skip,\
        take: limit,\
        include: \{\
          category: true,\
          source: true,\
        \},\
        orderBy: \{ name: 'asc' \},\
      \}),\
      this.prisma.indicator.count(\{ where: whereClause \}),\
    ]);\
\
    return \{ data, total \};\
  \}\
\
  async findOneBySlug(slug: string): Promise<Indicator> \{\
    const indicator = await this.prisma.indicator.findUnique(\{\
      where: \{ slug \},\
      include: \{\
        category: true,\
        source: true,\
        methodologies: true,\
        series: \{\
          include: \{\
            frequency: true,\
            unit: true,\
            geography: true,\
          \},\
        \},\
      \},\
    \});\
\
    if (!indicator) \{\
      throw new NotFoundException(`Indicator with slug $\{slug\} not found`);\
    \}\
\
    return indicator;\
  \}\
\}}