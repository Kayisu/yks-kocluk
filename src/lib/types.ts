// src/lib/types.ts

export enum ExamCategory {
    TYT = 'TYT',
    AYT_SAY = 'AYT_SAY',
    AYT_EA = 'AYT_EA',
    AYT_SOZ = 'AYT_SOZ',
    YDT = 'YDT',
    ORTAK = 'TYT-AYT Ortak'
}

export enum StudyType {
    SORU_COZUMU = 'soru_cozumu',
    KONU_CALISMA = 'konu_calisma',
    TEKRAR = 'tekrar'
}

export enum MockExamType {
    TYT = 'TYT',
    AYT = 'AYT',
    BRANS = 'brans'
}

export interface Subject {
    id: string;
    name: string;      // Örn: Matematik
    slug: string;      // Örn: matematik
    color: string;     // Örn: bg-blue-500
    question_count: number;
}

export interface Unit {
    id: string;
    title: string;
    subject: string;   // Relation ID
    exam_categories: ExamCategory[]; // Multi-select
}

export interface Topic {
    id: string;
    title: string;
    unit: string;      // Relation ID
    subject: string;   // Relation ID
}

export interface StudyLog {
    id: string;
    user: string;
    date: string;      // ISO Date string
    topic: string;     // Relation ID
    subject: string;   // Relation ID (Filtreleme için)
    type: StudyType;
    duration: number;  // Dakika cinsinden
    total_questions?: number;
    missed_count?: number; // Yanlış + Boş (KISS)
}

export interface MockExam {
    id: string;
    user: string;
    date: string;
    name: string;      // Örn: 3D Türkiye Geneli 1
    type: MockExamType;
    subject?: string;  // Sadece 'brans' türü için dolu olur
    total_net: number;
    details: any;      // JSON: { "turkce": 35.25, "sosyal": 15 ... }
}