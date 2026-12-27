import { ComponentType } from 'react';
import Branches from './Branches';
import Gate from './Gate';
import GraphWalk from './GraphWalk';
import { LeadRates, LeadSteps } from './Leads';
import Mask from './Mask';
import Promises from './Promises';
import TwoViews from './TwoViews';

/** Drawings a post can place with {figure:name|caption}. */
export const figures: Record<string, ComponentType | undefined> = {
  branches: Branches,
  gate: Gate,
  'graph-walk': GraphWalk,
  'lead-rates': LeadRates,
  'lead-steps': LeadSteps,
  mask: Mask,
  promises: Promises,
  'two-views': TwoViews,
};
