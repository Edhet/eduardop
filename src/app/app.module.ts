import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { TranslatePipe, provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { AppComponent } from './app.component';
import { ProjectListComponent } from './components/project-list/project-list.component';
import { FooterComponent } from './components/footer/footer.component';
import { SkillsAndExperienceComponent } from './components/skills-and-experience/skills-and-experience.component';
import { ProjectCardComponent } from './components/project-card/project-card.component';
import { TechDisplayComponent } from './components/tech-display/tech-display.component';
import { HeroComponent } from './components/hero/hero.component';
import { HeaderComponent } from './components/header/header.component';
import { FadeInDirective } from './directives/fade-in.directive';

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
    FadeInDirective,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    TranslatePipe
  ],
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true, runCoalescing: true }),
    provideHttpClient(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: './assets/i18n/',
        suffix: '.json'
      }),
      fallbackLang: 'en'
    })
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
