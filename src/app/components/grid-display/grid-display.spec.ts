import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridDisplay } from './grid-display';

describe('GridDisplay', () => {
  let component: GridDisplay;
  let fixture: ComponentFixture<GridDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
