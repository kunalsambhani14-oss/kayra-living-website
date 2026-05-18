import type { SchemaTypeDefinition } from "sanity";

import { seo } from "./objects/seo";
import { imageWithMeta } from "./objects/imageWithMeta";

import { collection } from "./documents/collection";
import { project } from "./documents/project";
import { testimonial } from "./documents/testimonial";
import { inspiration } from "./documents/inspiration";
import { architectInquiry } from "./documents/architectInquiry";
import { sourcingApplication } from "./documents/sourcingApplication";

import { homePage } from "./singletons/homePage";
import { collectionsPage } from "./singletons/collectionsPage";
import { interiorDesignPage } from "./singletons/interiorDesignPage";
import { chinaSourcePage } from "./singletons/chinaSourcePage";
import { aboutPage } from "./singletons/aboutPage";
import { projectsPage } from "./singletons/projectsPage";
import { contactPage } from "./singletons/contactPage";
import { siteSettings } from "./singletons/siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  // objects
  seo,
  imageWithMeta,
  // documents
  collection,
  project,
  testimonial,
  inspiration,
  architectInquiry,
  sourcingApplication,
  // singletons
  homePage,
  collectionsPage,
  interiorDesignPage,
  chinaSourcePage,
  aboutPage,
  projectsPage,
  contactPage,
  siteSettings,
];

export const singletonTypes = new Set([
  "homePage",
  "collectionsPage",
  "interiorDesignPage",
  "chinaSourcePage",
  "aboutPage",
  "projectsPage",
  "contactPage",
  "siteSettings",
]);
