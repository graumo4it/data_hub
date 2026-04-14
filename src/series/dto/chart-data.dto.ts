{\rtf1\ansi\ansicpg1251\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // src/series/dto/chart-data.dto.ts\
export interface ChartDataPoint \{\
  date: string;       // \uc0\u1060 \u1086 \u1088 \u1084 \u1072 \u1090  YYYY-MM-DD\
  value: number | null;\
  isRevised: boolean;\
  periodStart?: string;\
  periodEnd?: string;\
  asOfDate?: string;\
\}\
\
export interface ChartDataDto \{\
  seriesId: number;\
  indicatorSlug: string;\
  metricName: string;\
  temporalMode: 'PERIOD' | 'AS_OF_DATE';\
  unit: string;\
  data: ChartDataPoint[];\
\}}