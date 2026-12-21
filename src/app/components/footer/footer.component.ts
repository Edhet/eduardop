import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  public readonly GITHUB_SOURCE_URL = "https://github.com/Edhet/eduardop";

  time: string = "00:00";

  constructor(public translate: TranslateService, private readonly cdr: ChangeDetectorRef) { }

  ngOnInit() {
    setInterval(() => {
      this.setClockTime()
    }, 1000);
  }

  setClockTime() {
    const now = new Date(new Date().toLocaleString('en', {timeZone: 'America/Sao_Paulo'}));
    this.time = `${this.formatNumber(now.getHours())}:${this.formatNumber(now.getMinutes())}`;
    this.cdr.markForCheck();
  }

  private formatNumber(n: number) {
    const s = n.toString();
    return s.length == 1 ? `0${s}` : s;
  }
}
