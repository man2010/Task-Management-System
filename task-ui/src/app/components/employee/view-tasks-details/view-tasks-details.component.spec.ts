import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTasksDetailsComponent } from './view-tasks-details.component';

describe('ViewTasksDetailsComponent', () => {
  let component: ViewTasksDetailsComponent;
  let fixture: ComponentFixture<ViewTasksDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTasksDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewTasksDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
