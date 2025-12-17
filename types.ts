import React from 'react';

export interface Shipment {
  id: string;
  origin: string;
  destination: string;
  status: 'In Transit' | 'Customs Clearing' | 'Delivered' | 'Pending';
  eta: string;
  type: 'Sea' | 'Air' | 'Road';
  progress: number;
}

export interface QuoteRequest {
  origin: string;
  destination: string;
  type: string;
  weight: string;
}

export type PageView = 'home' | 'services' | 'resources' | 'portal' | 'contact';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export type ThemeMode = 'default' | 'ocean' | 'forest' | 'crimson' | 'midnight';

export interface ThemeSettings {
  fontFamily: string;
  heroImage: string;
  themeMode: ThemeMode;
  customColors?: {
    primary: string;
    secondary: string;
  };
  primaryColor?: string; // Kept for backward compatibility
}