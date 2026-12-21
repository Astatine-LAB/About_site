import { RiCodeView, RiNotionFill } from 'react-icons/ri';
import { LuClipboardCheck } from 'react-icons/lu';
import { TfiHarddrives } from 'react-icons/tfi';

import cosmosProjectLogo from '@/assets/image/project/COSMOS_PROJECT_LOGO.png';
import r10ProjectBanner from '@/assets/image/project/R10_PROJECT_LOGO.png';

import type { NavItem, ProjectItem, ServiceItem } from '@/types';

export const NAV_LINKS: NavItem[] = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Showcase', href: '#showcase' },
];

export const TECH_MARQUEE_ITEMS: string[] = [
    'Java',
    'System Architecture',
    'Performance Tuning',
    'Infrastructure Ops',
    'Data Pipeline',
    'TypeScript',
    'React',
    'Network Design',
    'Plugin Core',
    'Webhook Automation',
    'Linux Servers',
    'High Availability',
];

export const SERVICES_DATA: ServiceItem[] = [
    {
        index: '01',
        tag: 'APPLICATION',
        icon: <RiCodeView size={24} />,
        title: 'Java Application Ops',
        description:
            '비즈니스 요구사항에 부합하는 고성능 Java 기반 애플리케이션을 설계하고 구축합니다.',
        capabilities: ['Core Architecture', 'Plugin Systems', 'Long-Term Ops'],
        delay: 0,
    },
    {
        index: '02',
        tag: 'OPTIMIZATION',
        icon: <LuClipboardCheck size={24} />,
        title: 'Performance Optimization',
        description:
            '서비스 운영 환경을 분석하여 시스템 리소스를 효율적으로 활용하는 최적화 솔루션을 제안합니다.',
        capabilities: ['Profiling', 'Resource Efficiency', 'Bottleneck Removal'],
        delay: 60,
    },
    {
        index: '03',
        tag: 'INFRASTRUCTURE',
        icon: <TfiHarddrives size={24} />,
        title: 'Infrastructure Solution',
        description:
            '안정적인 서비스 운영을 위한 네트워크 아키텍처 설계부터 서버 구축까지, 올인원 인프라 솔루션을 제공합니다.',
        capabilities: ['Network Topology', 'Server Provisioning', 'Fault Tolerance'],
        delay: 120,
    },
];

/**
 * Showcase 섹션에 표시되는 프로젝트 목록입니다.
 * 신규 프로젝트를 추가할 때 아래 배열에 항목을 추가하면 필터와 상세 모달에 자동 반영됩니다.
 */
export const PROJECTS_DATA: ProjectItem[] = [
    {
        id: 'r10-core-architecture',
        index: '01',
        category: 'Architecture',
        status: 'Core System',
        imgSrc: r10ProjectBanner,
        alt: 'R10 Core Architecture Banner',
        imageStyle: 'banner',
        title: 'R10 Core Architecture',
        summary: 'Minecraft Astatine Project를 지탱하는 핵심 서버 코어 및 모듈형 플러그인 아키텍처',
        description:
            'Minecraft Astatine Project의 안정적인 서비스를 위한 핵심 서버 코어 및 플러그인 시스템을 개발하였습니다. 동시 접속 환경에서도 일관된 응답성과 유지보수성을 유지할 수 있도록 모듈화된 구조로 설계했습니다.',
        highlights: [
            '서비스 핵심 기능을 담당하는 전용 서버 코어 모듈 설계 및 구현',
            '확장성과 유지보수를 고려한 플러그인 아키텍처 정립',
            '운영 환경 안정성을 중심에 둔 시스템 구조화 및 문서화',
        ],
        techStack: ['Java', 'Server Core', 'Plugin Architecture', 'Infra Ops'],
        delay: 0,
        buttons: [
            {
                icon: <RiNotionFill size={16} />,
                text: 'Project Docs',
                url: 'https://jaxple.notion.site/R10-Project-1ae92da7e82181e6b595d3dd3128d484',
            },
        ],
    },
    {
        id: 'cosmos-data-pipeline',
        index: '02',
        category: 'Data Pipeline',
        status: 'Real-Time',
        imgSrc: cosmosProjectLogo,
        alt: 'COSMOS Data Pipeline Logo',
        imageStyle: 'emblem',
        title: 'Cosmos Data Pipeline',
        summary: 'TradingView Webhook 기반 실시간 가상화폐 시장 데이터 수집·분석·시각화 파이프라인',
        description:
            'TradingView Webhook을 연동하여 실시간 가상화폐 시장 데이터를 수집, 분석 및 시각화하는 파이프라인을 구축하였습니다. 시그널 수신부터 데이터 정제 및 조회까지 지연 없는 자동화 흐름을 구현했습니다.',
        highlights: [
            'TradingView Webhook 연동을 통한 실시간 시장 이벤트 수신',
            '수집 데이터의 정제·분석을 위한 엔드투엔드 파이프라인 구축',
            '운영 및 의사결정 지원을 위한 지표 시각화 인터페이스 구성',
        ],
        techStack: ['Webhook', 'Real-Time Pipeline', 'Market Data', 'Visualization'],
        delay: 60,
        buttons: [
            {
                icon: <RiNotionFill size={16} />,
                text: 'Project Docs',
                url: 'https://jaxple.notion.site/COSMOS-Project-23592da7e821809dab4eea238f51fd43?source=copy_link',
            },
        ],
    },
];
