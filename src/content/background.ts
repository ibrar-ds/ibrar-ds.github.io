import { credential, label, type Credential } from "@/lib/validate";
export type Position = {
  role: string;
  organization: string;
  period: string;
  summary: string;
};
type Background = {
  schoolAndCollege: Credential[];
  certifications: Credential[];
  positions: Position[];
  email?: string;
};
export function review(data: Background): Background {
  data.schoolAndCollege.forEach(credential);
  data.certifications.forEach(credential);
  for (const item of data.positions) {
    label(item.role);
    label(item.organization);
    label(item.period);
    label(item.summary);
  }
  if (
    data.email !== undefined &&
    !/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(data.email)
  )
    throw Error("Invalid public address");
  return data;
}
// Add only reviewed items intended for public display.
export const background = review({
  schoolAndCollege: [],
  certifications: [],
  positions: [],
});
