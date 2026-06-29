import type { Recommendation, RoadmapItem } from "../../shared/types";

export function buildRoadmap(recommendations: Recommendation[]): RoadmapItem[] {
    return recommendations.map((recommendation) => ({
        id: `roadmap_${recommendation.id}`,
        recommendationId: recommendation.id,
        title: recommendation.title,
        horizon: recommendation.horizon,
        priority: recommendation.priority,
        expectedEffect: recommendation.expectedEffect,
    }));
}