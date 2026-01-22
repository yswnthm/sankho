import React from 'react';

export interface Theme {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

export interface Tool {
  category: string;
  items: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}