import { HttpBackend, HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

const REPO = 'Comunidade-Cafe-Bugado/eventosPainelAdminAngular';
const LATEST_RELEASE_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
const STORAGE_KEY = 'eventos_admin_app_version';
const CACHE_MS = 5 * 60 * 1000;
const TAG_PATTERN = /^v\d+\.\d+\.\d+$/;

/**
 * Última versão lançada do painel, lida das releases do GitHub. A versão não vai
 * no build porque a release só é criada depois do CI, quando o deploy já saiu.
 */
@Injectable({ providedIn: 'root' })
export class AppVersionService {
  // Sem os interceptors: a marca é decorativa, então uma falha do GitHub não
  // deve avisar a pessoa nem ir para o Sentry.
  private readonly http = new HttpClient(inject(HttpBackend));

  /** Tag da release (ex.: `v1.0.0`), ou `null` enquanto não se sabe. */
  readonly version = signal<string | null>(readCache());

  readonly releaseUrl = computed(() => {
    const version = this.version();
    return version && `https://github.com/${REPO}/releases/tag/${version}`;
  });

  constructor() {
    if (this.version()) return;
    this.http.get<{ tag_name?: unknown } | null>(LATEST_RELEASE_URL).subscribe({
      next: (release) => {
        const tag = release?.tag_name;
        if (!isVersionTag(tag)) return;
        this.version.set(tag);
        writeCache(tag);
      },
      // Sem resposta do GitHub, a marca só não aparece.
      error: () => undefined,
    });
  }
}

function isVersionTag(value: unknown): value is string {
  return typeof value === 'string' && TAG_PATTERN.test(value);
}

function readCache(): string | null {
  try {
    const cached = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    const age = Date.now() - cached?.savedAt;
    return isVersionTag(cached?.version) && age >= 0 && age < CACHE_MS ? cached.version : null;
  } catch {
    return null;
  }
}

function writeCache(version: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version, savedAt: Date.now() }));
  } catch {
    // Sem espaço ou sem permissão: consulta de novo na próxima abertura.
  }
}
