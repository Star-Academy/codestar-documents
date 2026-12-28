import { Component, Inject, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Book } from '../../models/book.model';


@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogActions,
    MatDialogTitle,
    MatDialogContent,
    MatFormFieldModule,
    MatInputModule,
  ],
  standalone: true,
  selector: 'app-dialog-book-form',
  styleUrl: './dialog-book-form.css',
  templateUrl: './dialog-book-form.html',
})
export class DialogBookForm implements OnInit{

  bookForm: FormGroup;
  isEditMode = false;

  private fb = inject(FormBuilder);
  readonly dialogRef = inject(MatDialogRef<DialogBookForm>);

  data = inject<Book | null>(MAT_DIALOG_DATA);

  constructor() {
    this.bookForm = this.fb.group({
      id: [null],
      title: ['', Validators.required],
      author: ['', Validators.required],
      genre: ['', Validators.required],
      publicationDate: [''],
    });
  }


ngOnInit(): void {
  if (this.data) {
    this.isEditMode = true;
    this.bookForm.patchValue(this.data);
  }
}

  onSubmit() {
    if (this.bookForm.valid) {
      this.dialogRef.close(this.bookForm.value);
    } else {
      this.bookForm.markAllAsTouched();
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
