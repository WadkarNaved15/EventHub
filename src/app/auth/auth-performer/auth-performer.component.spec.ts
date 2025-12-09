import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthPerformerComponent } from './auth-performer.component';

describe('AuthPerformerComponent', () => {
  let component: AuthPerformerComponent;
  let fixture: ComponentFixture<AuthPerformerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthPerformerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthPerformerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
