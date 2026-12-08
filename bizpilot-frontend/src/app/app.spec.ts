import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should display the dashboard route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Executive Dashboard');
  });

  it('should provide navigation for every application module', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();

    const navigationLinks = fixture.nativeElement.querySelectorAll(
      'app-sidebar nav a.nav-item'
    ) as NodeListOf<HTMLAnchorElement>;
    expect(navigationLinks).toHaveLength(12);
    expect(Array.from(navigationLinks).every((link) => link.querySelector('app-icon'))).toBe(true);
    expect(fixture.nativeElement.querySelector('a[href="/settings"] app-icon')).toBeTruthy();
  });

  it('should render the products module workspace', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/products');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Products');
    expect(compiled.querySelector('.records-card')).toBeTruthy();
    expect(compiled.querySelectorAll('tbody tr').length).toBeGreaterThan(1);
  });

  it('should render the registration screen outside the ERP shell', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/auth/register');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Create your workspace');
    expect(compiled.querySelector('app-sidebar')).toBeNull();
  });

  it('should load every business module from its feature route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const modules = [
      ['products', 'Products'],
      ['inventory', 'Inventory'],
      ['customers', 'Customers'],
      ['suppliers', 'Suppliers'],
      ['sales', 'Sales & Orders'],
      ['purchases', 'Purchases'],
      ['invoices', 'Invoices & Payments'],
      ['warehouses', 'Warehouses'],
      ['reports', 'Reports & Analytics'],
      ['users', 'Users & Access'],
      ['notifications', 'Notifications'],
      ['settings', 'Settings']
    ];

    for (const [path, title] of modules) {
      await router.navigateByUrl(`/${path}`);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain(title);
    }

    await router.navigateByUrl('/inventory');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('tbody tr td')?.textContent).toContain('Professional Printer');
  });

  it('should add a record to the current in-memory list', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/products');
    fixture.detectChanges();
    await fixture.whenStable();

    const addButton = Array.from(
      fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>
    ).find((button) => button.textContent?.includes('Add product'));
    expect(addButton).toBeTruthy();
    addButton?.click();
    fixture.detectChanges();

    const nameInput = fixture.nativeElement.querySelector('.create-dialog input') as HTMLInputElement;
    nameInput.value = 'Demo Product';
    nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.create-dialog button[type="submit"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('7 records');
    expect(fixture.nativeElement.textContent).toContain('Demo Product');
  });

  it('should mark notification records as read', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/notifications');
    fixture.detectChanges();
    await fixture.whenStable();

    const markRead = Array.from(
      fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>
    ).find((button) => button.textContent?.includes('Mark all read'));
    expect(markRead).toBeTruthy();
    markRead?.click();
    fixture.detectChanges();

    const statuses = fixture.nativeElement.querySelectorAll('.status-badge') as NodeListOf<HTMLElement>;
    expect(statuses.length).toBeGreaterThan(0);
    expect(Array.from(statuses).every((status) => status.textContent?.trim() === 'Read')).toBe(true);
  });

  it('should not show a create action for settings', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/settings');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.page-heading button')).toBeNull();
  });
});
