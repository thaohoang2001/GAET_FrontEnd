import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountsPayableDashboardComponent } from './accounts-payable-dashboard.component';

describe('AccountsPayableDashboardComponent', () => {
  let component: AccountsPayableDashboardComponent;
  let fixture: ComponentFixture<AccountsPayableDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountsPayableDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountsPayableDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
