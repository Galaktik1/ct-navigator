import type {
    AssessmentResult,
    MLPrediction,
    Recommendation,
} from "../../shared/types";
import { domains } from "../../shared/constants/maturityModel";

export function predictMaturity(
    result: AssessmentResult,
    recommendations: Recommendation[]
): MLPrediction {
    const totalImpact = recommendations.reduce(
        (sum, recommendation) => sum + recommendation.impact,
        0
    );

    const closedLoopPenalty = 0.12;

    const predictedIndex = Math.min(
        5,
        result.integralIndex + totalImpact - closedLoopPenalty
    );

    const weakDomainFactors = result.domainScores
        .filter((domainScore) => domainScore.score < 3.4)
        .map((domainScore) => {
            const domain = domains.find((item) => item.id === domainScore.domainId);

            return {
                factor: domain?.title ?? domainScore.domainId,
                importance: Number((5 - domainScore.score).toFixed(2)),
            };
        })
        .sort((a, b) => b.importance - a.importance)
        .slice(0, 5);

    return {
        currentIndex: result.integralIndex,
        predictedIndex: Number(predictedIndex.toFixed(2)),
        growth: Number((predictedIndex - result.integralIndex).toFixed(2)),
        keyFactors: weakDomainFactors,
    };
}