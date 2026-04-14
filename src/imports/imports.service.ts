{\rtf1\ansi\ansicpg1251\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // src/imports/imports.service.ts\
import \{ Injectable, NotFoundException \} from '@nestjs/common';\
import \{ PrismaService \} from '../prisma/prisma.service';\
import \{ CreateImportRunDto \} from './dto/import-run.dto';\
\
@Injectable()\
export class ImportsService \{\
  constructor(private readonly prisma: PrismaService) \{\}\
\
  async startImportRun(dto: CreateImportRunDto) \{\
    return this.prisma.importRun.create(\{\
      data: \{\
        sourceType: dto.sourceType,\
        status: 'STARTED',\
      \},\
    \});\
  \}\
\
  async getImportStatus(importRunId: number) \{\
    const run = await this.prisma.importRun.findUnique(\{\
      where: \{ id: importRunId \},\
      select: \{ id: true, status: true, recordsInserted: true, recordsUpdated: true, errorMessage: true \}\
    \});\
    \
    if (!run) throw new NotFoundException('Import run not found');\
    return run;\
  \}\
\}}