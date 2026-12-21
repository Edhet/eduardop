import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProjectsService } from 'src/app/services/projects.service';

@Component({
  standalone: false,
  selector: 'app-project-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent {

  constructor(public projectsService: ProjectsService) { }
}
