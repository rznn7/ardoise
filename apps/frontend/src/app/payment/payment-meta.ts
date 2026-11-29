import { type GroupMember, type PaymentResponse } from '@ardoise/shared';
import { type TranslationKey, type Translator } from 'src/app/shared/i18n/translation-key';

import { shortDay } from './day-label';

export function paymentMeta(
  payment: Pick<PaymentResponse, 'payerMemberId' | 'paidAt' | 'splitType'>,
  members: readonly GroupMember[],
  meUserId: number,
  tr: Translator,
): string {
  const payer = members.find((member) => member.id === payment.payerMemberId);
  const name =
    payer?.userId === meUserId
      ? tr.translate('payment.meta.you')
      : (payer?.name ?? tr.translate('payment.meta.someone'));
  return [
    tr.translate('payment.meta.paidBy', { name }),
    shortDay(payment.paidAt, tr.locale),
    tr.translate(('payment.split.' + payment.splitType) as TranslationKey),
  ].join(' · ');
}
