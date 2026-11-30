import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { AuthService } from './services/auth.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should redirect signed-out users from appointments and render the login form', async () => {
    TestBed.inject(AuthService).user.set(null);
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    fixture.detectChanges();
    await router.navigateByUrl('/consultas');
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/login');
    expect(page.querySelector('h1')?.textContent).toContain('Entrar no VetCare');
    expect(page.querySelector('form input[type="password"]')).toBeTruthy();
    expect(page.querySelector('header')).toBeNull();
  });
});
