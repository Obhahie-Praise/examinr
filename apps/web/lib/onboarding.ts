const STORAGE_KEY = "examinr:onboarding";

export interface OnboardingData {
  personalinformation?: {
    fullname: string;
    preferedname: string;
    profilepicurl: string;
  };
  academicinformation?: {
    currentlevel: string;
    schoolname: string;
    schoollocation: string;
  };
  examinationgoals?: {
    intendedmajor: string;
    intendedinstitution: string;
    targetscore: string;
    targetyear: string;
    waec: boolean;
    jamb: boolean;
    neco: boolean;
    bece: boolean;
  };
  subjects?: {
    selectedsubjects: string[];
  };
  [key: string]: unknown;
}

export const getonboardingdata = (): OnboardingData => {
  if (typeof window === "undefined") return {};

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

export const saveonboardingdata = (data: OnboardingData) => {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const clearonboardingdata = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem(STORAGE_KEY);
};
