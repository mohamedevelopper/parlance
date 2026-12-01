// Store download buttons. Rendered only for released apps with verified links; otherwise an
// honest "not on the stores yet" notice with a link to the launch notification.
import { Bell, Smartphone } from 'lucide-react';

import { ButtonLink } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { hasStoreLink, type Product } from '@/config/products';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';

import { DownloadLink } from './download-link';
import { StoreQr } from './store-qr';

export function StoreButtons({ product, locale, dict, withQr }: { product: Product; locale: Locale; dict: Dictionary; withQr?: boolean }) {
  if (!hasStoreLink(product)) {
    return (
      <div className="flex flex-col gap-3">
        <p className="inline-flex items-center gap-2 text-sm text-muted">
          <Smartphone className="size-4" aria-hidden />
          {dict.store.comingSoon}
        </p>
        <ButtonLink href={`${localePath(locale, '/download')}#notify`} variant="secondary" className="self-start">
          <Bell className="size-4" aria-hidden />
          {dict.actions.getNotified}
        </ButtonLink>
      </div>
    );
  }
  const qrTarget = product.storeUrls.android ?? product.storeUrls.ios!;
  return (
    <div className="flex flex-wrap items-center gap-4">
      {product.storeUrls.android && <DownloadLink href={product.storeUrls.android} store="android" app={product.slug} label={dict.store.googlePlay} />}
      {product.storeUrls.ios && <DownloadLink href={product.storeUrls.ios} store="ios" app={product.slug} label={dict.store.appStore} />}
      {withQr && <StoreQr value={qrTarget} label={dict.store.scanQr} />}
    </div>
  );
}
