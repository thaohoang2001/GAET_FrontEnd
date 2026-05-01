import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevenueOutputDashboardComponent } from './revenue-output-dashboard.component';

describe('RevenueOutputDashboardComponent', () => {
  let component: RevenueOutputDashboardComponent;
  let fixture: ComponentFixture<RevenueOutputDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevenueOutputDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevenueOutputDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
