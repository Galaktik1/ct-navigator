import type { AssessmentResult, Recommendation } from "../../shared/types";
import { knowledgeBase } from "../../shared/constants/knowledgeBase";

export function generateRecommendations(
    result: AssessmentResult
): Recommendation[] {
    const weakCriterionIds = result.criterionScores
        .filter((criterionScore) => criterionScore.score < 2.6)
        .map((criterionScore) => criterionScore.criterionId);

    const recommendations = knowledgeBase
        .filter((recommendation) =>
            weakCriterionIds.includes(recommendation.criterionId)
        )
        .sort((a, b) => {
            const priorityWeight = { high: 3, medium: 2, low: 1 };
            return priorityWeight[b.priority] - priorityWeight[a.priority];
        });

    return recommendations;
}