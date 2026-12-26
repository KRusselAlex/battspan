import { useState } from 'react';

import { BuyerCheck } from '@/components/buyer-check';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function BuyerGuideScreen() {
  const { buyer } = useLanguage().t;
  // Kept in memory only: each phone being checked should start from a blank list.
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());

  function toggle(index: number) {
    setDone((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });
  }

  return (
    <Screen title={buyer.title} subtitle={buyer.intro}>
      <Card background="warningBackground" border="warningBackground">
        <ThemedText variant="title">{buyer.rulesTitle}</ThemedText>
        {buyer.rules.map((rule) => (
          <IconLine
            key={rule.title}
            icon="warning"
            color="warning"
            title={rule.title}
            body={rule.body}
          />
        ))}
      </Card>

      <ThemedText variant="title">{buyer.checksTitle}</ThemedText>
      <ThemedText color="textSecondary">
        {buyer.checksHint} {done.size}/{buyer.checks.length}
      </ThemedText>
      <ListCard>
        {buyer.checks.map((check, index) => (
          <BuyerCheck
            key={check.title}
            {...check}
            isFirst={index === 0}
            isDone={done.has(index)}
            onToggle={() => toggle(index)}
          />
        ))}
      </ListCard>

      <Card border="danger">
        <ThemedText variant="heading">{buyer.stopTitle}</ThemedText>
        {buyer.stops.map((stop) => (
          <IconLine key={stop} icon="stop" color="danger" body={stop} />
        ))}
      </Card>

      <Card>
        <ThemedText variant="heading">{buyer.limitsTitle}</ThemedText>
        <ThemedText>{buyer.limits}</ThemedText>
        <ThemedText variant="bodyStrong">{buyer.safest}</ThemedText>
      </Card>

      <ThemedText variant="heading">{buyer.sourcesTitle}</ThemedText>
      <ListCard>
        {buyer.sources.map((source, index) => (
          <ListRow
            key={source.url}
            isFirst={index === 0}
            title={source.title}
            detail={source.kind}
            url={source.url}
          />
        ))}
      </ListCard>
    </Screen>
  );
}
