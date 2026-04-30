import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['pt', 'en', 'es', 'ru', 'it', 'fr'],
  defaultLocale: 'pt',
  pathnames: {
    '/': '/',
    '/auth': '/auth',
    '/dashboard': '/dashboard',
    '/dashboard/batches': '/dashboard/batches',
    '/dashboard/units': '/dashboard/units',
    '/dashboard/supply-chain': '/dashboard/supply-chain',
    '/dashboard/analytics': '/dashboard/analytics',
    '/dashboard/settings': '/dashboard/settings',
    '/dashboard/audit': '/dashboard/audit',
    '/dashboard/nodes': '/dashboard/nodes',
    '/dashboard/validators': '/dashboard/validators',
    '/dashboard/governance': '/dashboard/governance',
    '/dashboard/security': '/dashboard/security',
    '/dashboard/ecosystem': '/dashboard/ecosystem',
    '/dashboard/dev-portal': '/dashboard/dev-portal',
    '/dashboard/contact': '/dashboard/contact',
    '/scanner': '/scanner',
    '/certificate/[id]': '/certificate/[id]',
    '/privacy': '/privacy',
    '/terms': '/terms',
    '/sla': '/sla'
  }
});

export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
