import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { Event } from '../../models/event.model';

@Component({
  standalone: false,
  selector: 'app-skills-and-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills-and-experience.component.html',
  styleUrls: ['./skills-and-experience.component.css']
})
export class SkillsAndExperienceComponent {
  public events$: Observable<Event[]>;

  constructor(public translate: TranslateService) {
    this.events$ = this.translate.stream('events');
  }
}
