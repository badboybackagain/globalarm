import { published } from "@/config/publication";
import { divisions as allDivisions } from "@/content/divisions";
import type { Division, Service } from "@/content/types";

import { corporateFinanceServices } from "./corporate-finance";
import { internationalFinanceServices } from "./international-finance";
import { profiles, type ProfileKey } from "./profiles";
import { riskServices } from "./risk";
import { strategicFinanceServices } from "./strategic-finance";
import { transactionServices } from "./transactions";

/** Everything written, approved or not. Pages use the filtered lists below. */
export const allServices: Service[] = [
  ...corporateFinanceServices,
  ...internationalFinanceServices,
  ...transactionServices,
  ...riskServices,
  ...strategicFinanceServices,
].map((service) => ({ ...service, ...profiles[service.slug as ProfileKey] }));

export const divisions: Division[] = published(allDivisions);
export const services: Service[] = published(allServices);

export const servicePath = (slug: string) => `/services/${slug}`;
export const findDivision = (slug: string) =>
  divisions.find((division) => division.slug === slug);
export const findService = (slug: string) =>
  services.find((service) => service.slug === slug);
export const servicesIn = (division: string) =>
  services.filter((service) => service.division === division);
