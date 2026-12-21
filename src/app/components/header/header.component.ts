import { animate, state, style, transition, trigger } from "@angular/animations";
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

@Component({
  standalone: false,
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  animations: [
    trigger('clicked', [
      state('small', style({
        transform: 'scale(1)',
      })),
      state('big', style({
        transform: 'scale(1.2)',
      })),
      transition('small => big', animate('125ms')),
      transition('big => small', animate('125ms')),
    ])
  ]
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly SELECTED_STYLE = ``;
  readonly UNSELECTED_STYLE = `text-neutral-500`;

  private readonly THEME_KEY_NAME = 'theme';

  themeBtnAnimationState = 'small';

  time = '00:00';
  private clockInterval?: ReturnType<typeof setInterval>;

  showIdentity = false;
  identityAnimated = false;
  private readonly onScroll = () => {
    const shouldShow = window.scrollY > 0;
    if (shouldShow !== this.showIdentity) {
      this.showIdentity = shouldShow;
      this.cdr.markForCheck();
    }
  };

  constructor(public translate: TranslateService, private readonly cdr: ChangeDetectorRef) { }

  ngOnInit() {
    const storedThemeSetting = localStorage.getItem(this.THEME_KEY_NAME);
    if (storedThemeSetting && storedThemeSetting === 'dark'
      || (!storedThemeSetting && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      this.setTheme('dark');
    }

    this.setClockTime();
    this.clockInterval = setInterval(() => this.setClockTime(), 1000);

    this.onScroll();
    window.addEventListener('scroll', this.onScroll, { passive: true });

    // Enable the opacity transition only after the first paint so the
    // header doesn't animate on initial load.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.identityAnimated = true;
        this.cdr.markForCheck();
      });
    });
  }

  ngOnDestroy() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
    window.removeEventListener('scroll', this.onScroll);
  }

  private setClockTime() {
    const now = new Date(new Date().toLocaleString('en', { timeZone: 'America/Sao_Paulo' }));
    this.time = `${this.formatNumber(now.getHours())}:${this.formatNumber(now.getMinutes())}`;
    this.cdr.markForCheck();
  }

  private formatNumber(n: number) {
    const s = n.toString();
    return s.length == 1 ? `0${s}` : s;
  }

  changeLanguage(language: string) {
    this.translate.use(language);
  }

  async changeTheme() {
    this.themeBtnAnimationState = 'big';
    const html = document.getElementsByTagName('html')[0];

    if (html.classList.contains('dark')) {
      this.setTheme('light');
    }
    else {
      this.setTheme('dark');
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
    this.themeBtnAnimationState = 'small';
    this.cdr.markForCheck();
  }

  private setTheme(theme: 'dark' | 'light') {
    localStorage.setItem(this.THEME_KEY_NAME, theme);
    const html = document.getElementsByTagName('html')[0];

    if (theme == 'dark') {
      html.classList.add('dark');
    }
    else {
      html.classList.remove('dark');
    }
  }
}
