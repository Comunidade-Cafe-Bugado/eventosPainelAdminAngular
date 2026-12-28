import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AppVersionService } from '../../../../core/services/app-version.service';
import { AppVersion } from './app-version';

describe('AppVersion', () => {
  it('só aparece quando a versão é conhecida e abre as notas em outra aba', async () => {
    const version = signal<string | null>(null);
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AppVersionService,
          useValue: { version, releaseUrl: () => 'https://exemplo.test/v1.0.0' },
        },
      ],
    });
    const fixture = TestBed.createComponent(AppVersion);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('a')).toBeNull();

    version.set('v1.0.0');
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.textContent).toBe('v1.0.0');
    expect(link.href).toBe('https://exemplo.test/v1.0.0');
    expect(link.target).toBe('_blank');
  });
});
