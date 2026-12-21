import { ProjectsService } from '../../services/projects.service';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})

export class HeroComponent implements OnInit {
  public readonly GITHUB_PROFILE = "https://github.com/Edhet";
  public readonly LINKEDIN_PROFILE = "https://www.linkedin.com/in/eduardo-pinheiro-freitas/";

  private readonly SLIDE_INTERVAL = 1500;
  private readonly MAX_VISIBLE_SLIDES = 3;

  public projectImages: string[] = [];
  public slides: { id: number; src: string }[] = [];
  private index = 0;
  private nextSlideId = 0;

  constructor(public translate: TranslateService, public projectService: ProjectsService, private readonly cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.projectImages = this.projectService.projectList.map(p => p.image);

    if (this.projectImages.length === 0) {
      return;
    }

    this.addSlide();
    setInterval(() => this.addSlide(), this.SLIDE_INTERVAL);
  }

  private addSlide() {
    this.slides.push({ id: this.nextSlideId++, src: this.projectImages[this.index] });
    this.index = (this.index + 1) % this.projectImages.length;

    if (this.slides.length > this.MAX_VISIBLE_SLIDES) {
      this.slides.shift();
    }

    this.cdr.markForCheck();
  }

  trackBySlideId(_index: number, slide: { id: number; src: string }) {
    return slide.id;
  }
}
