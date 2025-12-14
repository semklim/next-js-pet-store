import { createNavigation } from 'next-intl/navigation';
import { routing } from './I18nRouting';

export const { usePathname, Link, useRouter, redirect, permanentRedirect, getPathname } = createNavigation(routing);
