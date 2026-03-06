import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroTitleAndImage } from './hero-title-and-image';

describe('HeroTitleAndImage', () => {
  let component: HeroTitleAndImage;
  let fixture: ComponentFixture<HeroTitleAndImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroTitleAndImage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroTitleAndImage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
