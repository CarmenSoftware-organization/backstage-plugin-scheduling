import { Input, Label } from '@carmen/backstage-plugin-sdk/ui';
import { useI18n } from '@carmen/backstage-plugin-sdk/hooks';
import type { ActivityRollupJobConfig } from '@carmen/backstage-plugin-sdk/types';
import type { JobConfigFieldsProps } from './index';

export default function ActivityRollupConfigFields({
  value, onChange, readOnly,
}: JobConfigFieldsProps<ActivityRollupJobConfig>) {
  const { t } = useI18n();
  return (
    <div className="space-y-2">
      <Label htmlFor="days_back">{t('cronjob.config.daysBack')}</Label>
      <Input
        id="days_back"
        type="number"
        min={1}
        disabled={readOnly}
        value={value.days_back ?? 2}
        onChange={(e) => onChange({ ...value, days_back: Number(e.target.value) })}
      />
      <p className="text-xs text-muted-foreground">{t('cronjob.config.daysBackHint')}</p>
    </div>
  );
}
