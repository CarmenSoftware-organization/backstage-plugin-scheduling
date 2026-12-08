import { lazy } from 'react';
import { Clock } from 'lucide-react';
import type { BackstagePlugin } from '@carmen/backstage-plugin-sdk';

/**
 * Scheduling plugin — ถอดออกได้โดยลบบรรทัดใน `src/plugins/registry.ts` · ปิดชั่วคราวได้ที่ /backstage/features
 * Uninstall: drop it from `src/plugins/registry.ts`. Deactivate: /backstage/features.
 */
const plugin: BackstagePlugin = {
  id: 'scheduling',
  name: 'Scheduling',
  version: '1.0.1',
  routes: [
    {
      path: '/cronjobs',
      component: lazy(() => import('./pages/cronjobs/CronJobManagement')),
      requiredPermission: 'cronjob.read',
      feature: 'cronjobs',
    },
    {
      path: '/cronjobs/new',
      component: lazy(() => import('./pages/cronjobs/CronJobEdit')),
      requiredPermission: 'cronjob.read',
      feature: 'cronjobs',
    },
    {
      path: '/cronjobs/:id/edit',
      component: lazy(() => import('./pages/cronjobs/CronJobEdit')),
      requiredPermission: 'cronjob.read',
      feature: 'cronjobs',
    },
  ],
  nav: [
    { path: '/cronjobs', labelKey: 'nav.cronjobs', icon: Clock, permission: 'cronjob.read', groupKey: 'navGroup.scheduling', feature: 'cronjobs', order: 10 },
  ],
  features: [
    { key: 'cronjobs', labelKey: 'nav.cronjobs', groupKey: 'navGroup.scheduling', defaultState: 'active', order: 10 },
  ],
};

export default plugin;
