import { TestBed } from '@angular/core/testing';

import { producto } from './producto';

describe('Producto', () => {
  let service: producto;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(producto);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});