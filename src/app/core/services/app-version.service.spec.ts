import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AppVersionService } from './app-version.service';

const URL =
  'https://api.github.com/repos/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/releases/latest';
const KEY = 'eventos_admin_app_version';

describe('AppVersionService', () => {
  const interceptor = vi.fn((req, next) => next(req));
  let http: HttpTestingController;

  function create(): AppVersionService {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([interceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    return TestBed.inject(AppVersionService);
  }

  beforeEach(() => {
    localStorage.removeItem(KEY);
    interceptor.mockClear();
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(KEY);
  });

  it('mostra a última release e o link das notas', () => {
    const service = create();
    expect(service.version()).toBeNull();
    expect(service.releaseUrl()).toBeNull();

    http.expectOne(URL).flush({ tag_name: 'v1.2.3' });

    expect(service.version()).toBe('v1.2.3');
    expect(service.releaseUrl()).toBe(
      'https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/releases/tag/v1.2.3',
    );
  });

  it('não passa pelos interceptors, que avisariam a pessoa em caso de erro', () => {
    const service = create();
    http.expectOne(URL).flush('limite', { status: 403, statusText: 'Forbidden' });
    expect(service.version()).toBeNull();
    expect(interceptor).not.toHaveBeenCalled();
  });

  it('ignora resposta sem uma tag de versão', () => {
    const service = create();
    http.expectOne(URL).flush({ tag_name: 'teste/../x' });
    expect(service.version()).toBeNull();
    expect(localStorage.getItem(KEY)).toBeNull();
  });

  it('reaproveita a consulta recente', () => {
    localStorage.setItem(KEY, JSON.stringify({ version: 'v1.0.0', savedAt: Date.now() - 60_000 }));
    expect(create().version()).toBe('v1.0.0');
    http.expectNone(URL);
  });

  it('consulta de novo quando o que está guardado venceu ou está corrompido', () => {
    const old = JSON.stringify({ version: 'v1.0.0', savedAt: Date.now() - 6 * 60_000 });
    for (const stored of [old, '{quebrado', '{"version":"v1.0.0"}']) {
      TestBed.resetTestingModule();
      localStorage.setItem(KEY, stored);
      const service = create();
      http.expectOne(URL).flush({ tag_name: 'v1.1.0' });
      expect(service.version()).toBe('v1.1.0');
    }
  });
});
