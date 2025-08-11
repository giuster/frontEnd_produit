import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../product-list/product-list.component';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    public dialogRef: MatDialogRef<ProductFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Product | null
  ) {
    this.form = this.fb.group({
      name: [data?.name || '', Validators.required],
      description: [data?.description || '', Validators.required],
      price: [data?.price || 0, [Validators.required, Validators.min(0)]],
      inStock: [data?.inStock || false]
    });
  }

  save() {
    const product = this.form.value as Product;
    if (this.data?.id) {
      this.productService.updateProduct(this.data.id, product).subscribe(() => this.dialogRef.close(true));
    } else {
      this.productService.createProduct(product).subscribe(() => this.dialogRef.close(true));
    }
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
