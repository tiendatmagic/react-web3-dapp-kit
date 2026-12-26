import { DATA_DEMOS } from './dataDemos';
import { FEEDBACK_DEMOS } from './feedbackDemos';
import { FORM_DEMOS } from './formDemos';
import { NAVIGATION_DEMOS } from './navigationDemos';
import type { ComponentDemoEntry } from './types';
import { UTILITY_DEMOS } from './utilityDemos';
import { WEB3_DEMOS } from './web3Demos';

export const DEMO_REGISTRY: Record<string, ComponentDemoEntry> = {
  ...FORM_DEMOS,
  ...DATA_DEMOS,
  ...FEEDBACK_DEMOS,
  ...NAVIGATION_DEMOS,
  ...UTILITY_DEMOS,
  ...WEB3_DEMOS,
};
