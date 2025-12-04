import React from 'react';

export interface SponsorshipPlan {
  name: string;
  price: number;
  quotas: number;
  features: string[];
  color: string;
}

export interface Metric {
  label: string;
  value: string | number;
  description: string;
  icon?: React.ReactNode;
}

export enum VideoStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}