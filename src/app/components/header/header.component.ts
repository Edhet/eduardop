import { animate, state, style, transition, trigger } from "@angular/animations";
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from "@angular/core";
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
export class HeaderComponent implements OnInit {
  readonly SELECTED_STYLE = ``;
  readonly UNSELECTED_STYLE = `text-neutral-500`;

  private readonly THEME_KEY_NAME = 'theme';

  themeBtnAnimationState = 'small';

  constructor(public translate: TranslateService, private readonly cdr: ChangeDetectorRef) { }

  ngOnInit() {
    const storedThemeSetting = localStorage.getItem(this.THEME_KEY_NAME);
    if (storedThemeSetting && storedThemeSetting === 'dark'
      || (!storedThemeSetting && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      this.setTheme('dark');
    }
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
