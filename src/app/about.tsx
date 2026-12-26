import { BrandLogo } from '@/components/brand-logo';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Author } from '@/constants/author';
import { describeSystem } from '@/core/runtime/describe-runtime';
import { useLanguage } from '@/i18n/language-context';
import { getRuntimeInfo } from '@/services/runtime/get-runtime-info';

export default function AboutScreen() {
  const { t } = useLanguage();
  const info = getRuntimeInfo();
  const unknown = t.about.notReported;
  return (
    <Screen title={t.about.title}>
      <BrandLogo name={t.appName} />
      <ThemedText color="textSecondary">{t.tagline}</ThemedText>

      <ListCard>
        <ListRow isFirst title={t.about.author} value={Author.name} />
        <ListRow title={t.about.contact} detail={Author.email} url={`mailto:${Author.email}`} />
        <ListRow title={t.about.github} detail={Author.githubLabel} url={Author.githubUrl} />
        <ListRow title={t.about.source} detail={t.about.licence} url={Author.sourceUrl} />
      </ListCard>

      <ListCard>
        <ListRow isFirst title={t.about.version} value={info.appVersion ?? unknown} />
        <ListRow title={t.about.device} value={info.modelName ?? unknown} />
        <ListRow title={t.about.system} value={describeSystem(info) ?? unknown} />
        <ListRow title={t.about.host} value={t.about.hosts[info.host]} />
      </ListCard>

      <ThemedText variant="caption" color="textSecondary">
        {t.about.independent}
      </ThemedText>
    </Screen>
  );
}
