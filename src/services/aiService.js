import { request } from "./api";

export const getResumeScore = async (profileData) => {
  return request({
    url: "/ai/resume-score",
    method: "POST",
    data: { profileData },
  });
};

export const getRecommendedJobs = async (userSkills) => {
  return request({
    url: "/ai/recommend-jobs",
    method: "POST",
    data: { userSkills },
  });
};

export const getSkillGapAnalysis = async (userSkills, jobRequirements) => {
  return request({
    url: "/ai/skill-gap",
    method: "POST",
    data: { userSkills, jobRequirements },
  });
};

export const getAtsScore = async (profileData, jobDescription) => {
  return request({
    url: "/ai/ats-score",
    method: "POST",
    data: { profileData, jobDescription },
  });
};
