export type MaturityLevel =
    | "initial"
    | "basic"
    | "developing"
    | "integrated"
    | "optimized";

export type Priority = "high" | "medium" | "low";

export type Horizon = "0-6 месяцев" | "6-12 месяцев" | "12-18 месяцев";

export interface Enterprise {
    id: string;
    name: string;
    type: string;
    segment: string;
    scale: string;
    employees: string;
    assets: string;
    automationLevel: string;
    closedLoop: boolean;
}

export interface Domain {
    id: string;
    title: string;
    description: string;
}

export interface Criterion {
    id: string;
    domainId: string;
    title: string;
    description: string;
}

export interface Question {
    id: string;
    criterionId: string;
    text: string;
}

export interface Answer {
    questionId: string;
    value: number;
}

export interface DomainScore {
    domainId: string;
    score: number;
}

export interface CriterionScore {
    criterionId: string;
    score: number;
}

export interface AssessmentResult {
    integralIndex: number;
    level: MaturityLevel;
    domainScores: DomainScore[];
    criterionScores: CriterionScore[];
    weakDomains: string[];
    strongDomains: string[];
}

export interface Recommendation {
    id: string;
    domainId: string;
    criterionId: string;
    title: string;
    problem: string;
    description: string;
    expectedEffect: string;
    priority: Priority;
    horizon: Horizon;
    kpi: string;
    impact: number;
}

export interface RoadmapItem {
    id: string;
    recommendationId: string;
    title: string;
    horizon: Horizon;
    priority: Priority;
    expectedEffect: string;
}

export interface MLPrediction {
    currentIndex: number;
    predictedIndex: number;
    growth: number;
    keyFactors: {
        factor: string;
        importance: number;
    }[];
}