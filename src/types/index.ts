import type { ReactNode } from 'react';

export interface ServiceItem {
    index: string;
    tag: string;
    icon: ReactNode;
    title: string;
    description: string;
    capabilities: string[];
    delay: number;
}

export interface ProjectButton {
    icon: ReactNode;
    text: string;
    url: string;
}

export type ProjectImageStyle = 'banner' | 'emblem';

export interface ProjectItem {
    id: string;
    index: string;
    category: string;
    status: string;
    imgSrc: string;
    alt: string;
    imageStyle: ProjectImageStyle;
    title: string;
    summary: string;
    description: string;
    highlights: string[];
    techStack: string[];
    delay: number;
    buttons: ProjectButton[];
}

export interface NavItem {
    label: string;
    href: string;
}
