import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductoIDComponent } from './producto-id.component';

describe('ProductoIDComponent', () => {
  let component: ProductoIDComponent;
  let fixture: ComponentFixture<ProductoIDComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductoIDComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductoIDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
