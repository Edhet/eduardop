import { Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appFadeIn]',
  standalone: false
})
export class FadeInDirective implements OnInit, OnDestroy {
  @Input('appFadeIn') speed: 'slow' | 'quick' = 'slow';

  private observer?: IntersectionObserver;

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2
  ) { }

  ngOnInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.reveal();
      return;
    }

    this.renderer.addClass(this.el.nativeElement, 'fadeInPending');

    this.observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          this.reveal();
          this.observer?.disconnect();
          break;
        }
      }
    }, { threshold: 0 });

    this.observer.observe(this.el.nativeElement);
  }

  private reveal(): void {
    const element = this.el.nativeElement;
    this.renderer.removeClass(element, 'fadeInPending');
    this.renderer.addClass(element, this.speed === 'quick' ? 'quickFade' : 'slowFade');
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
