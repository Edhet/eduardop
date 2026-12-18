import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProjectListComponent } from './components/project-list/project-list.component';
import { FooterComponent } from './components/footer/footer.component';
import { SkillsAndExperienceComponent } from './components/skills-and-experience/skills-and-experience.component';
import { ProjectCardComponent } from './components/project-card/project-card.component';
import { TechDisplayComponent } from './components/tech-display/tech-display.component';
import { HeroComponent } from './components/hero/hero.component';
import { HeaderComponent } from './components/header/header.component';

@NgModule({
  declarations: [
    AppComponent,
    ProjectListComponent,
    HeroComponent,
    FooterComponent,
    SkillsAndExperienceComponent,
    ProjectCardComponent,
    TechDisplayComponent,
    HeaderComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule
  ],
  providers: [
    provideZoneChangeDetection()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
