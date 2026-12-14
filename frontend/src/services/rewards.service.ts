import { api } from "./http";

export const rewardsService = {
  get: (childId: number) => api.get(`/rewards/${childId}`),
  redeem: (childId: number, item: string) =>
    api.post("/rewards/redeem", { childId, item }),
};
