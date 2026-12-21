import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Eduardo P.';

  constructor(private translate: TranslateService) { }

  ngOnInit() {
    this.translate.onLangChange.subscribe(({ lang }) => {
      document.documentElement.setAttribute('lang', lang);
      localStorage.setItem('lang', lang);
    });

    const storedLang = localStorage.getItem('lang');
    if (storedLang === 'en' || storedLang === 'pt') {
      this.translate.use(storedLang);
    }
    else if (window.navigator.language.slice(0, 2) === 'pt') {
      this.translate.use('pt');
    }
    else {
      this.translate.use('en');
    }
  }
}
