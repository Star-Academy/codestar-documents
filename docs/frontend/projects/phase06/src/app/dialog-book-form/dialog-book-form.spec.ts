import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogBookForm } from './dialog-book-form';

describe('DialogBookForm', () => {
  let component: DialogBookForm;
  let fixture: ComponentFixture<DialogBookForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogBookForm],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogBookForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
