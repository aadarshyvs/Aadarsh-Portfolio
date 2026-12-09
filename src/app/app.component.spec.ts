import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'Aadarsh-Portfolio' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Aadarsh-Portfolio');
  });

  it('shows the résumé-backed work and projects by default', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Aadarsh Yedire');
    expect(compiled.textContent).toContain('Angular Tech Lead');
    expect(compiled.textContent).toContain('Sep 2022');
    expect(compiled.textContent).toContain('Elasticsearch Data Management Dashboard');
    expect(compiled.querySelector('nav[aria-label="Profile links"]')).toBeNull();
    expect(compiled.querySelector('a[download], a[href$=".pdf"]')).toBeNull();
  });
  it('switches from experience to skills via the section control', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const skills = Array.from(compiled.querySelectorAll('button')).find(
      button => button.textContent?.includes('Professional Skills')
    );
    expect(skills).toBeDefined();
    skills?.click();
    fixture.detectChanges();
    expect(skills?.getAttribute('aria-pressed')).toBe('true');
    expect(compiled.querySelector('#portfolio-section')?.textContent).toContain('Standalone Components');
  });
});
