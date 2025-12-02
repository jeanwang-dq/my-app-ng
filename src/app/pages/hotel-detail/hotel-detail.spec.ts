import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomList } from './hotel-detail';

describe('RoomList', () => {
  let component: RoomList;
  let fixture: ComponentFixture<RoomList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RoomList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
