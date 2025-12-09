import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerformerRequestComponent } from './performer-request.component';

describe('PerformerRequestComponent', () => {
  let component: PerformerRequestComponent;
  let fixture: ComponentFixture<PerformerRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerformerRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerformerRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
