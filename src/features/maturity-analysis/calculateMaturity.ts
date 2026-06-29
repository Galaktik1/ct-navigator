import type {
    Answer,
    AssessmentResult,
    CriterionScore,
    DomainScore,
    MaturityLevel,
} from "../../shared/types";
import { criteria, domains, questions } from "../../shared/constants/maturityModel";

function getMaturityLevel(index: number): MaturityLevel {
    if (index <= 1.8) return "initial";
    if (index <= 2.6) return "basic";
    if (index <= 3.4) return "developing";
    if (index <= 4.2) return "integrated";
    return "optimized";
}

export function getMaturityLevelLabel(level: MaturityLevel): string {
    const labels: Record<MaturityLevel, string> = {
        initial: "Начальный",
        basic: "Базовый",
        developing: "Развивающийся",
        integrated: "Интегрированный",
        optimized: "Управляемый и оптимизируемый",
    };

    return labels[level];
}

export function calculateMaturity(answers: Answer[]): AssessmentResult {
    const criterionScores: CriterionScore[] = criteria.map((criterion) => {
        const criterionQuestions = questions.filter(
            (question) => question.criterionId === criterion.id
        );

        const values = criterionQuestions
            .map((question) => answers.find((answer) => answer.questionId === question.id)?.value)
            .filter((value): value is number => typeof value === "number");

        const score =
            values.length > 0
                ? values.reduce((sum, value) => sum + value, 0) / values.length
                : 1;

        return {
            criterionId: criterion.id,
            score: Number(score.toFixed(2)),
        };
    });

    const domainScores: DomainScore[] = domains.map((domain) => {
        const domainCriteria = criteria.filter((criterion) => criterion.domainId === domain.id);

        const values = domainCriteria.map((criterion) => {
            return (
                criterionScores.find((criterionScore) => criterionScore.criterionId === criterion.id)
                    ?.score ?? 1
            );
        });

        const score = values.reduce((sum, value) => sum + value, 0) / values.length;

        return {
            domainId: domain.id,
            score: Number(score.toFixed(2)),
        };
    });

    const integralIndex =
        domainScores.reduce((sum, domainScore) => sum + domainScore.score, 0) /
        domainScores.length;

    const weakDomains = domainScores
        .filter((domainScore) => domainScore.score < 2.6)
        .map((domainScore) => domainScore.domainId);

    const strongDomains = domainScores
        .filter((domainScore) => domainScore.score >= 3.4)
        .map((domainScore) => domainScore.domainId);

    return {
        integralIndex: Number(integralIndex.toFixed(2)),
        level: getMaturityLevel(integralIndex),
        domainScores,
        criterionScores,
        weakDomains,
        strongDomains,
    };
}