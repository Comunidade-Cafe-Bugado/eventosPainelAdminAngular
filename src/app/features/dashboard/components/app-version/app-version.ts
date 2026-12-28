import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AppVersionService } from '../../../../core/services/app-version.service';

/** Marca de versão do painel. Leva para as notas da release. */
@Component({
  selector: 'app-version',
  template: `
    @if (appVersion.version(); as version) {
      <a
        [href]="appVersion.releaseUrl()"
        target="_blank"
        rel="noopener"
        class="version-link"
        [attr.aria-label]="version + ', ver o que mudou nesta versão'"
        >{{ version }}</a
      >
    }
  `,
  styleUrl: './app-version.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppVersion {
  readonly appVersion = inject(AppVersionService);
}
