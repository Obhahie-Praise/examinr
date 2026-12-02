const STORAGE_KEY = "examinr:onboarding";

interface OnboardingData {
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